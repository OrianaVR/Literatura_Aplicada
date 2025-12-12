"use client"

import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"

interface Document {
  id: string
  image: string
  name: string
  author: string
  summary: string
  date: string
  country: string
  link: string
  category: string
}

interface PageContent {
  title: string
  description: string
  categories?: string[]
  items?: Document[]
}

export default function ProduccionPage() {
  const { theme, isLoaded } = useTheme()
  const [pageContent, setPageContent] = useState<PageContent>({
    title: "Producción Académica",
    description: "Publicaciones, investigaciones y documentos académicos de nuestra red.",
    categories: ["Artículos", "Capítulos", "Libros", "Divulgaciones"],
    items: [
      {
        id: "1",
        name: "La Literatura en la Terapia",
        author: "Dr. Juan García",
        summary: "Estudio sobre los efectos terapéuticos de la literatura en la salud mental.",
        date: "2024",
        country: "España",
        link: "https://example.com",
        category: "Artículos",
        image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=300&fit=crop",
      },
    ],
  })
  const [selectedCategory, setSelectedCategory] = useState<string>("")

  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      const saved = localStorage.getItem("pageContent")
      if (saved) {
        try {
          const content = JSON.parse(saved)
          setPageContent(content.produccion || pageContent)
        } catch (e) {
          console.log("[v0] Error loading saved content, using defaults")
        }
      }
    }
  }, [isLoaded])

  if (!isLoaded) {
    return <div style={{ backgroundColor: theme?.backgroundColor || "#faf8f6", minHeight: "100vh" }} />
  }

  const documents = pageContent.items || []
  const categories = pageContent.categories || []
  const filteredDocuments = selectedCategory ? documents.filter((d) => d.category === selectedCategory) : documents

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
      <Navbar />

      <main className="min-h-screen py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h1
              className="text-5xl md:text-6xl font-bold mb-6"
              style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
            >
              {pageContent.title}
            </h1>
            <p className="text-lg max-w-2xl opacity-70" style={{ color: theme.textColor }}>
              {pageContent.description}
            </p>
          </div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div className="mb-12 flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory("")}
                className="px-6 py-2 rounded-sm font-medium transition-all"
                style={{
                  backgroundColor: selectedCategory === "" ? theme.vibrantColor : `${theme.primaryColor}15`,
                  color: selectedCategory === "" ? "#fff" : theme.primaryColor,
                }}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-6 py-2 rounded-sm font-medium transition-all"
                  style={{
                    backgroundColor: selectedCategory === cat ? theme.vibrantColor : `${theme.primaryColor}15`,
                    color: selectedCategory === cat ? "#fff" : theme.primaryColor,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                className="rounded-sm overflow-hidden border transition-all hover:shadow-lg"
                style={{ borderColor: `${theme.primaryColor}20` }}
              >
                {doc.image && (
                  <img src={doc.image || "/placeholder.svg"} alt={doc.name} className="w-full h-48 object-cover" />
                )}
                <div className="p-6 space-y-4">
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {doc.name}
                  </h3>
                  {doc.author && (
                    <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
                      {doc.author}
                    </p>
                  )}
                  <p style={{ color: theme.textColor }}>{doc.summary}</p>
                  <div className="flex flex-wrap gap-2 text-sm opacity-70">
                    {doc.date && <span>{doc.date}</span>}
                    {doc.country && <span>•</span>}
                    {doc.country && <span>{doc.country}</span>}
                  </div>
                  {doc.link && (
                    <a
                      href={doc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-sm font-medium transition-all hover:opacity-80"
                      style={{
                        backgroundColor: theme.vibrantColor,
                        color: "#fff",
                      }}
                    >
                      Leer artículo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg opacity-60" style={{ color: theme.textColor }}>
                No hay documentos en esta categoría
              </p>
            </div>
          )}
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
