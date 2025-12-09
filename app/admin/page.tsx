"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { useTheme } from "@/components/theme-provider"
import { ThemeEditor } from "@/components/theme-editor"
import { ContentEditor } from "@/components/content-editor"

export default function AdminPanel() {
  const router = useRouter()
  const { theme, isLoaded } = useTheme()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [activeTab, setActiveTab] = useState<"theme" | "content">("theme")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAdmin = sessionStorage.getItem("adminAuth")
      if (!isAdmin) {
        router.push("/")
      } else {
        setIsAuthorized(true)
      }
    }
  }, [router])

  if (!isLoaded || !isAuthorized) return <div style={{ backgroundColor: "#faf8f6", minHeight: "100vh" }} />

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
      <Navbar />

      <main className="min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-12">
            <h1
              className="text-4xl md:text-5xl font-bold mb-3"
              style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
            >
              Panel de Administración
            </h1>
            <p className="text-base opacity-60" style={{ color: theme.textColor }}>
              Personaliza tu sitio web editando colores, tipografía y contenido
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-12 border-b" style={{ borderColor: `${theme.primaryColor}20` }}>
            <button
              onClick={() => setActiveTab("theme")}
              className="px-6 py-4 font-medium transition-all text-base"
              style={{
                color: activeTab === "theme" ? theme.primaryColor : theme.textColor,
                borderBottom: activeTab === "theme" ? `3px solid ${theme.primaryColor}` : "none",
                opacity: activeTab === "theme" ? 1 : 0.6,
              }}
            >
              Tema y Colores
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className="px-6 py-4 font-medium transition-all text-base"
              style={{
                color: activeTab === "content" ? theme.primaryColor : theme.textColor,
                borderBottom: activeTab === "content" ? `3px solid ${theme.primaryColor}` : "none",
                opacity: activeTab === "content" ? 1 : 0.6,
              }}
            >
              Contenido de Páginas
            </button>
          </div>

          {/* Content */}
          <div>
            {activeTab === "theme" && <ThemeEditor />}
            {activeTab === "content" && <ContentEditor />}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="py-12 px-6 border-t mt-20"
        style={{
          borderColor: `${theme.primaryColor}20`,
          backgroundColor: `${theme.primaryColor}05`,
        }}
      >
        <div className="max-w-6xl mx-auto text-center text-sm opacity-60">
          <p style={{ color: theme.textColor }}>
            © 2025 Red Internacional de Literatura Aplicada. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
