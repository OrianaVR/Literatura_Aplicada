"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "./theme-provider"

interface AdminLoginProps {
  onSuccess: () => void
  onClose: () => void
}

export function AdminLogin({ onSuccess, onClose }: AdminLoginProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { theme } = useTheme()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (password === "admin123") {
      sessionStorage.setItem("adminAuth", "true")
      onSuccess()
      router.push("/admin")
    } else {
      setError("Contraseña incorrecta")
      setPassword("")
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div
        className="rounded-sm p-8 max-w-md w-full mx-4 border"
        style={{
          backgroundColor: theme.backgroundColor,
          borderColor: `${theme.primaryColor}20`,
        }}
      >
        <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}>
          Acceso Admin
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: theme.textColor }}>
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError("")
              }}
              className="w-full px-4 py-3 border rounded-sm focus:outline-none transition-colors"
              style={{
                borderColor: error ? "#ef4444" : `${theme.accentColor}40`,
                backgroundColor: theme.backgroundColor,
                color: theme.textColor,
              }}
              placeholder="Ingrese la contraseña"
              autoFocus
            />
          </div>

          {error && <div className="text-red-600 text-sm font-medium">{error}</div>}

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 py-3 rounded-sm font-medium transition-all hover:opacity-80"
              style={{
                backgroundColor: theme.primaryColor,
                color: theme.backgroundColor,
              }}
            >
              Acceder
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-sm border font-medium transition-all hover:opacity-70"
              style={{
                borderColor: `${theme.primaryColor}30`,
                color: theme.textColor,
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
