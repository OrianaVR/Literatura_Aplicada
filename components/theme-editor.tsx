"use client"

import { useTheme, type ThemeConfig } from "@/components/theme-provider"
import { useState } from "react"

export function ThemeEditor() {
  const { theme, updateTheme, saveTheme } = useTheme()
  const [localTheme, setLocalTheme] = useState(theme)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState(false)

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

  const handleSave = async () => {
    setSaving(true)
    setError(false)
    const ok = await saveTheme()
    setSaving(false)
    if (ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } else {
      setError(true)
      setTimeout(() => setError(false), 4000)
    }
  }

  return (
    <div className="space-y-12">
      {/* Aviso de guardado compartido */}
      <div
        className="flex items-start gap-3 p-4 rounded-sm border text-sm"
        style={{ borderColor: `${theme.accentColor}40`, backgroundColor: `${theme.accentColor}10` }}
      >
        <span style={{ color: theme.accentColor }}>🌐</span>
        <p style={{ color: theme.textColor, opacity: 0.8 }}>
          Los cambios que guardes aquí serán visibles para <strong>todos los visitantes</strong> del sitio,
          en cualquier computador.
        </p>
      </div>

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
          Elige las fuentes para tu sitio
        </p>
        <div className="space-y-6">
          <div className="p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <label className="block font-semibold mb-3" style={{ color: theme.primaryColor }}>
              Fuente de Títulos
            </label>
            <div className="grid grid-cols-1 gap-2">
              {fontOptions.map((font) => (
                <button
                  key={font.value}
                  onClick={() => handleFontChange("headingFont", font.value)}
                  className="px-4 py-3 rounded-sm text-left transition-all"
                  style={{
                    backgroundColor:
                      localTheme.headingFont === font.value ? theme.primaryColor : `${theme.primaryColor}08`,
                    color: localTheme.headingFont === font.value ? theme.backgroundColor : theme.primaryColor,
                    fontFamily: font.value,
                  }}
                >
                  {font.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <label className="block font-semibold mb-3" style={{ color: theme.primaryColor }}>
              Fuente de Cuerpo
            </label>
            <div className="grid grid-cols-1 gap-2">
              {bodyFontOptions.map((font) => (
                <button
                  key={font.value}
                  onClick={() => handleFontChange("bodyFont", font.value)}
                  className="px-4 py-3 rounded-sm text-left transition-all"
                  style={{
                    backgroundColor:
                      localTheme.bodyFont === font.value ? theme.primaryColor : `${theme.primaryColor}08`,
                    color: localTheme.bodyFont === font.value ? theme.backgroundColor : theme.primaryColor,
                    fontFamily: font.value,
                  }}
                >
                  {font.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Botón guardar global */}
      <div className="flex flex-col items-end gap-2">
        {error && (
          <p className="text-sm text-red-500">
            ⚠ Error al guardar en el servidor. Los cambios solo se guardaron localmente.
          </p>
        )}
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-sm font-medium transition-all hover:opacity-80 disabled:opacity-50"
          style={{
            backgroundColor: saved ? theme.secondaryColor : theme.vibrantColor,
            color: "#fff",
          }}
        >
          {saving ? "Guardando..." : saved ? "✓ Guardado para todos" : "Guardar cambios para todos"}
        </button>
      </div>
    </div>
  )
}
