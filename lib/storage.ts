/**
 * storage.ts
 * 
 * Servicio de almacenamiento compartido.
 * 
 * CÓMO FUNCIONA:
 * - Los datos se guardan en un backend compartido (API route de Next.js + archivo JSON en servidor)
 * - Todos los usuarios leen del mismo backend → cambios del admin son visibles para todos
 * - También se guarda en localStorage como caché local para velocidad
 * 
 * SETUP REQUERIDO:
 * 1. Crea el archivo /data/site-data.json en la raíz del proyecto (vacío: {})
 * 2. Asegúrate de que Next.js pueda escribir en esa carpeta en producción
 *    (en Vercel usa una DB externa como Vercel KV o Supabase)
 */

export const STORAGE_KEYS = {
  THEME: "theme",
  CONTENT: "pageContent",
} as const

// URL base del API — funciona en local y producción
const API_BASE = "/api/storage"

/**
 * Lee un valor del storage compartido del servidor
 */
export async function getSharedData<T>(key: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}?key=${encodeURIComponent(key)}`, {
      cache: "no-store",
    })
    if (!res.ok) throw new Error("fetch failed")
    const json = await res.json()
    if (json.value !== undefined && json.value !== null) {
      return json.value as T
    }
  } catch (e) {
    console.warn("[storage] Server fetch failed, using localStorage fallback:", e)
    // Fallback a localStorage
    if (typeof window !== "undefined") {
      const local = localStorage.getItem(key)
      if (local) {
        try { return JSON.parse(local) } catch {}
      }
    }
  }
  return fallback
}

/**
 * Guarda un valor en el storage compartido del servidor
 */
export async function setSharedData<T>(key: string, value: T): Promise<boolean> {
  // Guardar en localStorage inmediatamente (optimistic update)
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value))
  }

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    })
    return res.ok
  } catch (e) {
    console.error("[storage] Server save failed:", e)
    return false
  }
}
