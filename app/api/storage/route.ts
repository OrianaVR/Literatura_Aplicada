import { NextRequest, NextResponse } from "next/server"
import { Redis } from "@upstash/redis"

// Aumentar límite de body para imágenes base64
export const maxDuration = 30

const redis = Redis.fromEnv()

// Tamaño máximo por chunk en Redis (~900KB para estar bajo el límite de 1MB)
const CHUNK_SIZE = 900_000

// Divide un string largo en chunks y los guarda en Redis como claves separadas
async function setLarge(key: string, value: any) {
  const str = JSON.stringify(value)
  
  if (str.length <= CHUNK_SIZE) {
    // Cabe en un solo valor — borrar chunks anteriores si existían
    await redis.del(`${key}__chunks`)
    await redis.set(key, value)
    return
  }

  // Partir en chunks
  const chunks: string[] = []
  for (let i = 0; i < str.length; i += CHUNK_SIZE) {
    chunks.push(str.slice(i, i + CHUNK_SIZE))
  }

  // Guardar cada chunk
  const pipeline = redis.pipeline()
  chunks.forEach((chunk, i) => pipeline.set(`${key}__chunk__${i}`, chunk))
  pipeline.set(`${key}__chunks`, chunks.length) // índice: cuántos chunks hay
  pipeline.del(key) // borrar clave simple si existía
  await pipeline.exec()
}

async function getLarge(key: string): Promise<any> {
  // Ver si hay chunks
  const chunkCount = await redis.get<number>(`${key}__chunks`)
  
  if (!chunkCount) {
    // Valor simple
    return await redis.get(key)
  }

  // Recuperar todos los chunks en paralelo
  const pipeline = redis.pipeline()
  for (let i = 0; i < chunkCount; i++) {
    pipeline.get(`${key}__chunk__${i}`)
  }
  const results = await pipeline.exec()
  const full = (results as string[]).join("")
  return JSON.parse(full)
}

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key")
  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 })
  }

  try {
    const value = await getLarge(key)
    return NextResponse.json(
      { value: value ?? null },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    )
  } catch (e) {
    console.error("[api/storage] GET error:", e)
    return NextResponse.json({ error: "Storage error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { key, value } = body

    if (!key) {
      return NextResponse.json({ error: "Missing key" }, { status: 400 })
    }

    await setLarge(key, value)
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("[api/storage] POST error:", e)
    return NextResponse.json({ error: "Storage error" }, { status: 500 })
  }
}