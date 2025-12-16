"use client"

import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { ChevronDown, ChevronUp } from "lucide-react"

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
  doi?: string
  keywords?: string
  journal?: string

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
    description: "Conoce una serie de textos académicos que reflexionan alrededor de la noción de literatura aplicada o que de qué manera las prácticas literarias inciden en distintos escenarios de la vida práctica.",
    categories: ["Artículos", "Capítulos", "Libros", "Divulgación"],
    items: [
      {
               id: "1",
        name: "Sedative Power of Poetry: Study of Julia Darling's 'The Poetry Cure'",
        author: "Salloom, A. T.",
        summary:
          "Expresar los sentimientos de forma creativa ayuda a la mayoría de los pacientes a afrontar las vicisitudes de la vida y puede ser un salvavidas para los pacientes. Este estudio tiene como objetivo analizar los aspectos curativos de la poesía en 'The Poetry Cure' de Julia Darling.",
        date: "2021",
        country: "Iraq",
        link: "https://doi.org/10.5281/zenodo.4556183",
        category: "Artículos",
        doi: "10.5281/zenodo.4556183",
        journal: "Utopía y Praxis Latinoamericana",
        keywords:
          "life-save poems, sedative power, Julia Darling, poder sedativo, poemas que salvan vidas, terapia de poesía",
        image: "/img_evidencia_sedative.jpg",
      },
      {
        id: "2",
        name: "Implementing Developmental Bibliotherapy to Manage Anger in Students With Learning Disabilities",
        author: "Kaymaz, Çiğdem; Bayhan, Pinar",
        summary:
          "Los estudiantes con dificultades específicas de aprendizaje (SLD) a veces experimentan ira, que puede afectar negativamente su desempeño académico y relaciones sociales si no se maneja adecuadamente. La biblioterapia es un método efectivo para el manejo de la ira.",
        date: "2025",
        country: "Turquía",
        link: "https://doi.org/10.1177/10534512241305328",
        category: "Divulgaciones",
        doi: "10.1177/10534512241305328",
        journal: "Intervention in School & Clinic",
        keywords: "anger management, child development, developmental bibliotherapy, specific learning disability",
        image: "/placeholder.svg",
      },
      {
        id: "3",
        name: "Bibliotherapy and Social and Emotional Learning in the Elementary Music Setting",
        author: "Watts, Sarah H.; Piña, Kay",
        summary:
          "La biblioterapia es una técnica que invita a los niños a verse a sí mismos en los personajes de la literatura infantil cuidadosamente seleccionada con la intención de hacer conexiones, desarrollar empatía, desarrollar habilidades sociales, procesar situaciones difíciles y más.",
        date: "2023",
        country: "USA",
        link: "https://doi.org/10.1177/27527646231154541",
        category: "Artículos",
        doi: "10.1177/27527646231154541",
        journal: "Journal of General Music Education",
        keywords: "bibliotherapy, children's literature, elementary music, SEL",
        image: "/placeholder.svg",
      },
      {
        id: "4",
        name: "Use of Bibliotherapy in the Treatment of Grief and Loss: A Guide to Current Counseling Practices",
        author: "Briggs, Cynthia A.; Pehrsson, Dale-Elizabeth",
        summary:
          "El duelo es un proceso complejo y dinámico que influye en individuos de todas las edades. Este artículo proporciona una descripción general de los constructos históricos y contemporáneos del asesoramiento de duelo. La biblioterapia, una herramienta de asesoramiento creativa, se presenta como una intervención apropiada al asesorar a clientes en duelo.",
        date: "2008",
        country: "USA",
        link: "https://doi.org/10.1002/j.2161-0029.2008.tb00041.x",
        category: "Capítulos",
        doi: "10.1002/j.2161-0029.2008.tb00041.x",
        journal: "Adultspan Journal",
        keywords: "bibliotherapy, grief counseling, loss treatment, therapeutic reading",
        image: "/img_evidencia_counseling.jpg",
      },
      {
        id: "5",
        name: "Developing critical thinking among children and bibliotherapy in the library: an approach based on the traditional stories",
        author: "Bišćan, Frida; Krpan, Keti",
        summary:
          "El artículo tiene como objetivo señalar las posibilidades de desarrollar el pensamiento crítico en los niños mediante la realización de talleres de biblioterapia en la biblioteca, basados en la plantilla de un cuento infantil tradicional. Se presenta como parte del proyecto Erasmus+ Traditional children's stories for a common future - TRACE.",
        date: "2023",
        country: "Eslovenia",
        link: "https://doi.org/10.55741/knj.67.1-2.7",
        category: "Artículos",
        doi: "10.55741/knj.67.1-2.7",
        journal: "Library / Knjižnica",
        keywords:
          "bibliotherapy in the library, critical thinking, methods, traditional stories, biblioterapija v knjižnici, kritično mišljenje",
        image: "/img_evidencia_developing.jpg",
      },
      {
        id: "6",
        name: "Effect of forgiveness-based bibliotherapy on forgiveness, self-esteem and psychological symptoms in nursing students",
        author: "Avci, Dilek; Kuzu, Sila",
        summary:
          "Aunque el perdón es una virtud crucial tanto para el autocuidado de las enfermeras como para la atención holística del paciente, la educación sobre el perdón está poco representada en la mayoría de los planes de estudio de enfermería. Este estudio evalúa el efecto de la biblioterapia en el perdón, la autoestima, la depresión, la ansiedad y el estrés en estudiantes de enfermería.",
        date: "2025",
        country: "USA",
        link: "https://doi.org/10.1016/j.teln.2025.06.006",
        category: "Divulgaciones",
        doi: "10.1016/j.teln.2025.06.006",
        journal: "Teaching and Learning in Nursing",
        keywords: "Bibliotherapy, Forgiveness, Nursing students, Psychological symptoms, Self-esteem",
        image: "/placeholder.svg",
      },
    ],
  })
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
  const sortedDocuments = [...documents].sort((a, b) => {
    const yearA = Number.parseInt(a.date)
    const yearB = Number.parseInt(b.date)
    return yearB - yearA // Descending order (newest first)
  })
  const filteredDocuments = selectedCategory ? sortedDocuments.filter((d) => d.category === selectedCategory) : sortedDocuments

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {filteredDocuments.map((doc) => {
              const isExpanded = expandedCards.has(doc.id)
              return (
                <div
                  key={doc.id}
                  className="rounded-sm overflow-hidden border transition-all hover:shadow-lg flex flex-col"
                  style={{ borderColor: `${theme.primaryColor}20` }}
                >
                  {doc.image && (
                    <img src={doc.image || "/placeholder.svg"} alt={doc.name} className="w-full h-40 object-cover" />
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
                        {isExpanded ? doc.summary : `${doc.summary.slice(0, 100)}...`}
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
                          <>
                            Ver menos <ChevronUp size={16} />
                          </>
                        ) : (
                          <>
                            Leer más <ChevronDown size={16} />
                          </>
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

          {/* CTA TEXTO ANTES DEL FOOTER */}
<section
  className="py-16 px-6 text-center border-t animate-fadeInUp"
  style={{
    borderColor: `${theme.vibrantColor}50`,
    backgroundColor: `${theme.vibrantColor}05`, 
  }}
>
  <div className="max-w-3xl mx-auto">
    <h3
      className="font-bold mb-4
                 text-lg sm:text-xl md:text-3xl"
      style={{
        fontFamily: theme.headingFont,
        color: theme.primaryColor,
      }}
    >
      ¿Quieres que tu texto aparezca en nuestra página?
    </h3>

    <a
      href="mailto:jppinop@eafit.edu.co?subject=Publicación de texto en Red Internacional de Literatura Aplicada"
      className="inline-block mt-4 px-8 py-3 text-base font-medium rounded-sm
                 transition-all duration-300
                 hover:opacity-90 hover:scale-105
                 shadow-sm hover:shadow-md"
      style={{
        backgroundColor: theme.primaryColor,
        color: "#fff",
      }}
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
          <p className="mb-4"
          style={{ color: "#fff" }}>¿Te interesa conocer más o hacer parte de nuestra red? Escríbenos en:</p>
          
          <a href="mailto:jppinop@eafit.edu.co" style={{ color: theme.vibrantColor}} className="mb-8 inline-block">
            jppinop@eafit.edu.co</a>
          
          <p style={{ color: "#fff" }}>
            © 2025 Red Internacional de Literatura Aplicada. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
