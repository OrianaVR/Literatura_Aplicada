"use client"

import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"

interface Project {
  id: string
  image: string
  name: string
  organization: string
  description: string
  date: string
  country: string
  link: string
  category: string
}

interface PageContent {
  title: string
  description: string
  categories?: string[]
  items?: Project[]
}

export default function ProyectosPage() {
  const { theme, isLoaded } = useTheme()
  const [pageContent, setPageContent] = useState<PageContent>({
    title: "Proyectos de Literatura Aplicada",
    description: "Conoce una serie de proyectos que emplean la literatura en escenarios pedagógicos, terapéuticos o sociopolíticos, que dan cuenta de las posibilidades de las prácticas literarias para beneficio de individuos y comunidades.",
    categories: ["Proyectos Pedagógicos", "Proyectos Terapéuticos", "Proyectos Sociopolíticos"],
    items: [
      {
        id: "1",
        name: "The Reader.org",
        organization: "The Reader Organization",
        description: "Proyecto dedicado a la promoción de la lectura y literatura compartida.",
        date: "2024",
        country: "Reino Unido",
        link: "https://www.thereader.org.uk/",
        category: "Proyectos Terapéuticos",
        image: "https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=300&fit=crop",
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
          setPageContent(content.proyectos || pageContent)
        } catch (e) {
          console.log("[v0] Error loading saved content, using defaults")
        }
      }
    }
  }, [isLoaded])

  if (!isLoaded) {
    return <div style={{ backgroundColor: theme?.backgroundColor || "#faf8f6", minHeight: "100vh" }} />
  }

  const projects = pageContent.items || []
  const categories = pageContent.categories || []
  const filteredProjects = selectedCategory ? projects.filter((p) => p.category === selectedCategory) : projects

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

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-sm overflow-hidden border transition-all hover:shadow-lg"
                style={{ borderColor: `${theme.primaryColor}20` }}
              >
                {project.image && (
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6 space-y-4">
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {project.name}
                  </h3>
                  {project.organization && (
                    <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
                      {project.organization}
                    </p>
                  )}
                  <p style={{ color: theme.textColor }}>{project.description}</p>
                  <div className="flex flex-wrap gap-2 text-sm opacity-70">
                    {project.date && <span>{project.date}</span>}
                    {project.country && <span>•</span>}
                    {project.country && <span>{project.country}</span>}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-sm font-medium transition-all hover:opacity-80"
                      style={{
                        backgroundColor: theme.vibrantColor,
                        color: "#fff",
                      }}
                    >
                      Ver proyecto
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg opacity-60" style={{ color: theme.textColor }}>
                No hay proyectos en esta categoría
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
      ¿Quieres que tu proyecto aparezca en nuestra página?
    </h3>

    <a
      href="mailto:mailto:jppinop@eafit.edu.co?subject=Publicación de proyecto en Red Internacional de Literatura Aplicada"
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
