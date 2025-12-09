"use client"

import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"

interface Activity {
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
  items?: Activity[]
}

export default function ActividadesPage() {
  const { theme, isLoaded } = useTheme()
  const [pageContent, setPageContent] = useState<PageContent>({
    title: "Actividades de la Red",
    description: "Jornadas, coloquios y eventos realizados por nuestra red internacional.",
    categories: ["Jornadas", "Coloquios", "Encuentros", "Seminarios"],
    items: [
      {
        id: "1",
        name: "Primer Coloquio Internacional",
        organization: "Red Internacional de Literatura Aplicada",
        description: "Encuentro para discutir la aplicación de la literatura en contextos contemporáneos.",
        date: "2024",
        country: "Argentina",
        link: "https://example.com",
        category: "Coloquios",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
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
          setPageContent(content.actividades || pageContent)
        } catch (e) {
          console.log("[v0] Error loading saved content, using defaults")
        }
      }
    }
  }, [isLoaded])

  if (!isLoaded) {
    return <div style={{ backgroundColor: theme?.backgroundColor || "#faf8f6", minHeight: "100vh" }} />
  }

  const activities = pageContent.items || []
  const categories = pageContent.categories || []
  const filteredActivities = selectedCategory ? activities.filter((a) => a.category === selectedCategory) : activities

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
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

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-sm overflow-hidden border transition-all hover:shadow-lg"
                style={{ borderColor: `${theme.primaryColor}20` }}
              >
                {activity.image && (
                  <img
                    src={activity.image || "/placeholder.svg"}
                    alt={activity.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6 space-y-4">
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {activity.name}
                  </h3>
                  {activity.organization && (
                    <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
                      {activity.organization}
                    </p>
                  )}
                  <p style={{ color: theme.textColor }}>{activity.description}</p>
                  <div className="flex flex-wrap gap-2 text-sm opacity-70">
                    {activity.date && <span>{activity.date}</span>}
                    {activity.country && <span>•</span>}
                    {activity.country && <span>{activity.country}</span>}
                  </div>
                  {activity.link && (
                    <a
                      href={activity.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-sm font-medium transition-all hover:opacity-80"
                      style={{
                        backgroundColor: theme.vibrantColor,
                        color: "#fff",
                      }}
                    >
                      Más información
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg opacity-60" style={{ color: theme.textColor }}>
                No hay actividades en esta categoría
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
