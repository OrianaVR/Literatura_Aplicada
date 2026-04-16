"use client"

import { useTheme } from "@/components/theme-provider"
import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useSharedContent } from "@/lib/useSharedContent"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"


export default function ProduccionPage() {
  const { theme, isLoaded } = useTheme()
  const { content: pageContent, loading } = useSharedContent("produccion")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set())

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  if (!isLoaded || loading) {
    return <div style={{ backgroundColor: theme?.backgroundColor || "#faf8f6", minHeight: "100vh" }} />
  }

  const documents = (pageContent.items || []) as any[]
  const categories = pageContent.categories || []
  const sortedDocuments = [...documents].sort((a, b) => {
    const yearA = Number.parseInt(a.date)
    const yearB = Number.parseInt(b.date)
    return yearB - yearA
  })
  const filteredDocuments = selectedCategory
    ? sortedDocuments.filter((d) => d.category === selectedCategory)
    : sortedDocuments

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor, fontFamily: "Space Grotesk, sans-serif" }}>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {filteredDocuments.map((doc) => {
              const isExpanded = expandedCards.has(doc.id)
              return (
                <div
                  key={doc.id}
                  className="rounded-sm overflow-hidden border transition-all hover:shadow-lg flex flex-col"
                  style={{ borderColor: `${theme.primaryColor}20` }}
                >
            {doc.images && doc.images.length > 0 && (
                          <div className="relative">
                            {doc.images.length === 1 ? (
                              <img
                                src={doc.images[0] || "/placeholder.svg"}
                                alt={doc.name}
                                className="w-full h-48 object-cover"
                              />
                            ) : (
                              <Carousel className="w-full">
                                <CarouselContent>
                                  {doc.images.map((img: string, idx: number) => (
                                    <CarouselItem key={idx}>
                                      <img
                                        src={img || "/placeholder.svg"}
                                        alt={`${doc.name} - ${idx + 1}`}
                                        className="w-full h-48 object-cover"
                                      />
                                    </CarouselItem>
                                  ))}
                                </CarouselContent>
                                <CarouselPrevious className="left-2" />
                                <CarouselNext className="right-2" />
                              </Carousel>
                            )}
                          </div>
                        )}
                  <div className="p-4 space-y-3 flex-1 flex flex-col">
                    <h3
                      className="text-sm font-bold leading-tight"
                      style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                    >
                      {doc.name}
                    </h3>
                    {doc.author && (
                      <p className="text-xs opacity-70" style={{ color: theme.textColor }}>
                        {doc.author}
                      </p>
                    )}

                    <div className="flex-1">
                      <p className="text-xs" style={{ color: theme.textColor }}>
                        {isExpanded ? doc.summary : `${(doc.summary || "").slice(0, 100)}...`}
                      </p>

                      {isExpanded && (
                        <div className="mt-3 space-y-2 text-xs opacity-70" style={{ color: theme.textColor }}>
                          {doc.journal && (
                            <p>
                              <strong>Revista:</strong> {doc.journal}
                            </p>
                          )}
                          {doc.doi && (
                            <p>
                              <strong>DOI:</strong> {doc.doi}
                            </p>
                          )}
                          {doc.keywords && (
                            <p>
                              <strong>Palabras clave:</strong> {doc.keywords}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs opacity-70">
                      {doc.date && <span>{doc.date}</span>}
                      {doc.country && <span>•</span>}
                      {doc.country && <span>{doc.country}</span>}
                    </div>

                    <div className="flex gap-2 mt-auto pt-2">
                      <button
                        onClick={() => toggleCard(doc.id)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-sm text-sm font-medium transition-all"
                        style={{
                          backgroundColor: `${theme.primaryColor}15`,
                          color: theme.primaryColor,
                        }}
                      >
                        {isExpanded ? (
                          <>Ver menos <ChevronUp size={16} /></>
                        ) : (
                          <>Leer más <ChevronDown size={16} /></>
                        )}
                      </button>

                      {doc.link && (
                        <a
                          href={doc.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3 py-1.5 rounded-sm text-sm font-medium transition-all hover:opacity-80"
                          style={{
                            backgroundColor: theme.vibrantColor,
                            color: "#fff",
                          }}
                        >
                          Ver artículo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg opacity-60" style={{ color: theme.textColor }}>
                No hay documentos en esta categoría
              </p>
            </div>
          )}

          {/* CTA */}
          <section
            className="py-16 px-6 text-center border-t animate-fadeInUp"
            style={{
              borderColor: `${theme.vibrantColor}50`,
              backgroundColor: `${theme.vibrantColor}05`,
            }}
          >
            <div className="max-w-3xl mx-auto">
              <h3
                className="font-bold mb-4 text-lg sm:text-xl md:text-3xl"
                style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
              >
                ¿Quieres que tu texto aparezca en nuestra página?
              </h3>
              <a
                href="mailto:jppinop@eafit.edu.co?subject=Publicación de texto en Red Internacional de Literatura Aplicada"
                className="inline-block mt-4 px-8 py-3 text-base font-medium rounded-sm transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-sm hover:shadow-md"
                style={{ backgroundColor: theme.primaryColor, color: "#fff" }}
              >
                Haz clic aquí
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="py-12 px-6 border-t"
        style={{
          borderColor: `${theme.primaryColor}20`,
          backgroundColor: theme.primaryColor,
        }}
      >
        <div className="max-w-6xl mx-auto text-center text-sm">
          <h3 className="text-lg font-bold mb-4" style={{ color: "#fff" }}>
            CONTACTANOS
          </h3>
          <p className="mb-4" style={{ color: "#fff" }}>
            ¿Te interesa conocer más o hacer parte de nuestra red? Escríbenos en:
          </p>
          <a href="mailto:jppinop@eafit.edu.co" style={{ color: theme.vibrantColor }} className="mb-8 inline-block">
            jppinop@eafit.edu.co
          </a>
          <p style={{ color: "#fff" }}>
            © 2025 Red Internacional de Literatura Aplicada. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
