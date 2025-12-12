"use client"

import { useTheme, type ThemeConfig } from "@/components/theme-provider"
import { useState } from "react"

export function ThemeEditor() {
  const { theme, updateTheme } = useTheme()
  const [localTheme, setLocalTheme] = useState(theme)

  const colorOptions = [
    {
      label: "Color Primario",
      key: "primaryColor" as keyof ThemeConfig,
      desc: "Usado en títulos y botones principales",
    },
    { label: "Color Secundario", key: "secondaryColor" as keyof ThemeConfig, desc: "Acentos y elementos secundarios" },
    { label: "Color Acentos", key: "accentColor" as keyof ThemeConfig, desc: "Detalles y bordes" },
    { label: "Color Vibrante", key: "vibrantColor" as keyof ThemeConfig, desc: "Color vivo para destacar elementos" },
    { label: "Fondo", key: "backgroundColor" as keyof ThemeConfig, desc: "Color de fondo de la página" },
    { label: "Texto", key: "textColor" as keyof ThemeConfig, desc: "Color principal del texto" },
  ]

  const fontOptions = [
    { label: "IBM Plex Serif (global)", value: '"IBM Plex Serif", serif' },
    { label: "Playfair Display", value: "Playfair Display, serif" },
    { label: "Georgia", value: "Georgia, serif" },
    { label: "Cormorant Garamond", value: "Cormorant Garamond, serif" },
  ]

  const bodyFontOptions = [
    { label: "Space Grotesk (global)", value: '"Space Grotesk"' },
    { label: "Inter", value: "Inter, system-ui, sans-serif" },
    { label: "System UI", value: "system-ui, sans-serif" },
    { label: "Georgia", value: "Georgia, serif" },
  ]

  const handleColorChange = (key: keyof ThemeConfig, value: string) => {
    const updated = { ...localTheme, [key]: value }
    setLocalTheme(updated)
    updateTheme(updated)
  }

  const handleFontChange = (fontType: "headingFont" | "bodyFont", value: string) => {
    const updated = { ...localTheme, [fontType]: value }
    setLocalTheme(updated)
    updateTheme(updated)
  }

  return (
    <div className="space-y-12">
      {/* Colores */}
      <div>
        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}>
          Colores
        </h2>
        <p className="text-sm opacity-60 mb-8" style={{ color: theme.textColor }}>
          Personaliza la paleta de colores de tu sitio
        </p>
        <div className="grid grid-cols-1 gap-6">
          {colorOptions.map((option) => (
            <div key={option.key} className="p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <label className="block font-semibold mb-1" style={{ color: theme.primaryColor }}>
                    {option.label}
                  </label>
                  <p className="text-sm opacity-60" style={{ color: theme.textColor }}>
                    {option.desc}
                  </p>
                </div>
                <input
                  type="color"
                  value={localTheme[option.key] as string}
                  onChange={(e) => handleColorChange(option.key, e.target.value)}
                  className="w-16 h-16 rounded-sm cursor-pointer border"
                  style={{ borderColor: `${theme.primaryColor}20` }}
                />
              </div>
              <input
                type="text"
                value={localTheme[option.key] as string}
                onChange={(e) => handleColorChange(option.key, e.target.value)}
                className="w-full px-4 py-2 border rounded-sm focus:outline-none transition-colors"
                style={{
                  borderColor: `${theme.accentColor}40`,
                  backgroundColor: theme.backgroundColor,
                  color: theme.textColor,
                }}
                placeholder="#000000"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tipografía */}
      <div>
        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}>
          Tipografía
        </h2>
        <p className="text-sm opacity-60 mb-8" style={{ color: theme.textColor }}>
          Elige las fuentes para títulos y cuerpo
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <label className="block font-semibold mb-4" style={{ color: theme.primaryColor }}>
              Fuente para Títulos
            </label>
            <select
              value={localTheme.headingFont}
              onChange={(e) => handleFontChange("headingFont", e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none"
              style={{
                borderColor: `${theme.accentColor}40`,
                backgroundColor: theme.backgroundColor,
                color: theme.textColor,
              }}
            >
              {fontOptions.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
          <div className="p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <label className="block font-semibold mb-4" style={{ color: theme.primaryColor }}>
              Fuente para Cuerpo
            </label>
            <select
              value={localTheme.bodyFont}
              onChange={(e) => handleFontChange("bodyFont", e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none"
              style={{
                borderColor: `${theme.accentColor}40`,
                backgroundColor: theme.backgroundColor,
                color: theme.textColor,
              }}
            >
              {bodyFontOptions.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div
        className="p-8 rounded-sm border"
        style={{
          backgroundColor: `${theme.primaryColor}05`,
          borderColor: `${theme.primaryColor}20`,
        }}
      >
        <h3
          className="text-2xl font-bold mb-4"
          style={{ fontFamily: localTheme.headingFont || theme.headingFont, color: theme.primaryColor }}
        >
          Vista previa de título
        </h3>
        <p className="text-base leading-relaxed" style={{ fontFamily: localTheme.bodyFont || theme.bodyFont, color: theme.textColor }}>
          Este es un párrafo de vista previa con la tipografía y colores que has seleccionado. Verás cómo se vería en la
          página principal.
        </p>
      </div>
    </div>
  )
}
