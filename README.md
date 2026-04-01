# 🌐 Panel Admin — Almacenamiento Compartido

## ¿Qué se cambió y por qué?

### El problema original
El `localStorage` solo existe en el navegador de cada usuario. Cuando el admin guardaba cambios, **solo se guardaban en su computador**. Nadie más los veía.

### La solución: API Route de Next.js + archivo JSON en servidor

Los cambios ahora se guardan en el servidor a través de una API interna de Next.js. Todos los visitantes leen del mismo lugar → los cambios del admin son visibles para todos.

---

## Archivos nuevos / modificados

```
lib/
  storage.ts              ← Servicio de lectura/escritura compartida (nuevo)
  useSharedContent.ts     ← Hook para que las páginas lean contenido del server (nuevo)

app/
  api/
    storage/
      route.ts            ← API Route de Next.js que guarda en /data/site-data.json (nuevo)

components/
  theme-provider.tsx      ← Ahora usa storage compartido + expone saveTheme()
  theme-editor.tsx        ← Botón "Guardar para todos" llama al server
  content-editor.tsx      ← Carga y guarda en server, no en localStorage
```

---

## Setup en tu proyecto

### 1. Copia los archivos
Coloca cada archivo en su ruta correspondiente dentro de tu proyecto Next.js.

### 2. Crea la carpeta de datos
```bash
mkdir -p data
echo "{}" > data/site-data.json
```

### 3. Instala dependencias (si no las tienes)
No se necesitan dependencias extra. La API usa `fs` (Node.js built-in) y `fetch` del navegador.

### 4. (Opcional) Actualiza tus páginas para leer contenido dinámico

En cualquier página, reemplaza el contenido hardcodeado por el hook:

```tsx
// Antes (hardcodeado):
const title = "Acerca de nosotros"
const members = [{ name: "Dr. Juan Pérez", ... }]

// Después (dinámico desde servidor):
import { useSharedContent } from "@/lib/useSharedContent"

export default function AboutPage() {
  const { content, loading } = useSharedContent("about")
  
  if (loading) return <div>Cargando...</div>
  
  return (
    <div>
      <h1>{content.title}</h1>
      <p>{content.description}</p>
      {content.members?.map(m => (
        <div key={m.name}>{m.name} — {m.role}</div>
      ))}
    </div>
  )
}
```

---

## Cómo funciona el flujo

```
Admin guarda cambio
       ↓
content-editor.tsx → POST /api/storage → escribe en /data/site-data.json
       ↓
Cualquier visitante abre la página
       ↓
useSharedContent() → GET /api/storage → lee de /data/site-data.json
       ↓
Ve los datos actualizados ✓
```

---

## Para producción en Vercel (o servidor serverless)

En Vercel, el sistema de archivos es efímero — los archivos se borran entre deployments.

**Opción recomendada: Vercel KV (Redis, gratis en plan hobby)**

1. Ir a vercel.com → tu proyecto → Storage → Create KV Store
2. `npm install @vercel/kv`
3. En `app/api/storage/route.ts`, reemplaza las funciones `readData`/`writeData`:

```ts
import { kv } from "@vercel/kv"

// GET:
const value = await kv.get(key)
return NextResponse.json({ value: value ?? null })

// POST:
await kv.set(key, value)
return NextResponse.json({ success: true })
```

**Otras opciones:**
- Supabase (PostgreSQL gratuito): https://supabase.com
- PlanetScale / Neon (MySQL/Postgres)
- MongoDB Atlas (gratuito hasta 512MB)

---

## Seguridad importante

⚠️ Actualmente la contraseña admin es `admin123` en `admin-login.tsx`.

**Para producción, cambia esto a:**
- Una variable de entorno: `process.env.ADMIN_PASSWORD`
- O un sistema de auth real (NextAuth.js, Clerk, etc.)

También, la API route `/api/storage` actualmente no verifica si el que llama es un admin. Para mayor seguridad, valida la sesión del admin en el POST.
