import { NextRequest, NextResponse } from "next/server"
import { Redis } from "@upstash/redis"

const redis = Redis.fromEnv()

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key")
  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 })
  }

  try {
    const value = await redis.get(key)
    return NextResponse.json(
      { value: value ?? null },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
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

    await redis.set(key, value)
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("[api/storage] POST error:", e)
    return NextResponse.json({ error: "Storage error" }, { status: 500 })
  }
}
