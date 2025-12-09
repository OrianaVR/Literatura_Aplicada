"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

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
  primaryColor: "#3d4c4f",
  secondaryColor: "#2d4a5e",
  accentColor: "#a89878",
  vibrantColor: "#d97757",
  backgroundColor: "#faf8f6",
  textColor: "#2b2b2b",
  headingFont: "Playfair Display, serif",
  bodyFont: "Inter, system-ui, sans-serif",
}

interface ThemeContextType {
  theme: ThemeConfig
  updateTheme: (newTheme: Partial<ThemeConfig>) => void
  isLoaded: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setTheme({ ...defaultTheme, ...parsed })
      } catch {
        setTheme(defaultTheme)
      }
    } else {
      setTheme(defaultTheme)
    }
    setIsLoaded(true)
  }, [])

  const updateTheme = (newTheme: Partial<ThemeConfig>) => {
    const updated = { ...theme, ...newTheme }
    setTheme(updated)
    localStorage.setItem("theme", JSON.stringify(updated))

    document.documentElement.style.setProperty("--primary-color", updated.primaryColor)
    document.documentElement.style.setProperty("--secondary-color", updated.secondaryColor)
    document.documentElement.style.setProperty("--accent-color", updated.accentColor)
    document.documentElement.style.setProperty("--vibrant-color", updated.vibrantColor)
    document.documentElement.style.setProperty("--background-color", updated.backgroundColor)
    document.documentElement.style.setProperty("--text-color", updated.textColor)
  }

  useEffect(() => {
    if (isLoaded) {
      document.documentElement.style.setProperty("--primary-color", theme.primaryColor)
      document.documentElement.style.setProperty("--secondary-color", theme.secondaryColor)
      document.documentElement.style.setProperty("--accent-color", theme.accentColor)
      document.documentElement.style.setProperty("--vibrant-color", theme.vibrantColor)
      document.documentElement.style.setProperty("--background-color", theme.backgroundColor)
      document.documentElement.style.setProperty("--text-color", theme.textColor)
    }
  }, [isLoaded, theme])

  return <ThemeContext.Provider value={{ theme, updateTheme, isLoaded }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
