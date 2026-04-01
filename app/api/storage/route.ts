/**
 * app/api/storage/route.ts
 * 
 * API Route de Next.js que actúa como backend de almacenamiento compartido.
 * Guarda los datos en /data/site-data.json en el servidor.
 * 
 * NOTA PARA PRODUCCIÓN:
 * En Vercel u otros hosts serverless, el sistema de archivos es efímero.
 * Para producción real, reemplaza la lógica de readData/writeData con:
 *   - Vercel KV (Redis): https://vercel.com/storage/kv
 *   - Supabase (PostgreSQL): https://supabase.com
 *   - PlanetScale / Neon
 * Ver comentarios abajo para ejemplos de Vercel KV.
 */

import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const DATA_FILE = path.join(process.cwd(), "data", "site-data.json")

// ─── Helpers de lectura/escritura ────────────────────────────────────────────

async function readData(): Promise<Record<string, unknown>> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

async function writeData(data: Record<string, unknown>): Promise<void> {
  const dir = path.dirname(DATA_FILE)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8")
}

// ─── GET: leer un valor ───────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key")
  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 })
  }

  const data = await readData()
  return NextResponse.json(
    { value: data[key] ?? null },
    {
      headers: {
        // No cachear — siempre datos frescos
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Pragma": "no-cache",
      },
    }
  )
}

// ─── POST: guardar un valor ───────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { key, value } = body

    if (!key) {
      return NextResponse.json({ error: "Missing key" }, { status: 400 })
    }

    const data = await readData()
    data[key] = value
    await writeData(data)

    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("[api/storage] Error:", e)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   ALTERNATIVA PARA VERCEL KV (producción real en Vercel):
   
   1. npm install @vercel/kv
   2. Configura KV en tu dashboard de Vercel y copia las env vars
   3. Reemplaza readData/writeData con:

   import { kv } from "@vercel/kv"
   
   // GET:
   const value = await kv.get(key)
   return NextResponse.json({ value })
   
   // POST:
   await kv.set(key, value)
   return NextResponse.json({ success: true })
   
───────────────────────────────────────────────────────────────────────────── */
