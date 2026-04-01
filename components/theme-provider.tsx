"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { getSharedData, setSharedData, STORAGE_KEYS } from "@/lib/storage"

export interface ThemeConfig {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  vibrantColor: string
  backgroundColor: string
  textColor: string
  headingFont: string
  bodyFont: string
}

const defaultTheme: ThemeConfig = {
  primaryColor: "#2B2B2B",
  secondaryColor: "#2B2B2B",
  accentColor: "#a89878",
  vibrantColor: "#d97706",
  backgroundColor: "#fff6e7",
  textColor: "#2B2B2B",
  headingFont: '"IBM Plex Serif", serif',
  bodyFont: '"Space Grotesk"',
}

interface ThemeContextType {
  theme: ThemeConfig
  updateTheme: (newTheme: Partial<ThemeConfig>) => void
  saveTheme: () => Promise<boolean>
  isLoaded: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme)
  const [isLoaded, setIsLoaded] = useState(false)

  // Cargar tema desde el servidor (compartido) al montar
  useEffect(() => {
    getSharedData<ThemeConfig>(STORAGE_KEYS.THEME, defaultTheme).then((saved) => {
      const merged = { ...defaultTheme, ...saved }
      setTheme(merged)
      applyThemeToCss(merged)
      setIsLoaded(true)
    })
  }, [])

  const applyThemeToCss = (t: ThemeConfig) => {
    document.documentElement.style.setProperty("--primary-color", t.primaryColor)
    document.documentElement.style.setProperty("--secondary-color", t.secondaryColor)
    document.documentElement.style.setProperty("--accent-color", t.accentColor)
    document.documentElement.style.setProperty("--vibrant-color", t.vibrantColor)
    document.documentElement.style.setProperty("--background-color", t.backgroundColor)
    document.documentElement.style.setProperty("--text-color", t.textColor)
  }

  // Actualizar el estado local (en tiempo real, sin guardar aún)
  const updateTheme = (newTheme: Partial<ThemeConfig>) => {
    const updated = { ...theme, ...newTheme }
    setTheme(updated)
    applyThemeToCss(updated)
  }

  // Guardar en el servidor (para que todos lo vean)
  const saveTheme = async (): Promise<boolean> => {
    return setSharedData(STORAGE_KEYS.THEME, theme)
  }

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, saveTheme, isLoaded }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
