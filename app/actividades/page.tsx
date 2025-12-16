"use client"

import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

interface Activity {
  id: string
  name: string
  organization: string
  description: string
  date: string
  location: string
  participants: string[]
  images?: string[]

}

interface PageContent {
  title: string
  description: string
  items?: Activity[]
}

export default function ActividadesPage() {
  const { theme, isLoaded } = useTheme()
  const [pageContent, setPageContent] = useState<PageContent>({
    title: "Actividades de la Red",
    description: "Conoce los distintos escenarios académicos que hemos promovido o en los que hemos participado para posicionar y profundizar en las implicaciones y alcances de la literatura aplicada. ",
    items: [
      {
        id: "1",
        name: "II Jornada de Literatura Aplicada",
        organization: "Universidad EAFIT",
        description:
          "Un escenario para el impulso del trabajo en red, la exploración de alianzas y la conversación sostenida alrededor de las posibilidades de incidencia de la literatura.",
        date: "7 de octubre de 2025",
        location: "Universidad EAFIT, Medellín",
        participants: [
          "José Sánchez Carbó, Universidad Ibero Puebla (Méx.)",
          "Sneider Saavedra Rey, Universidad",
          "Jorge Manuel Escobar, Universidad Nacional de Colombia sede Medellín",
          "Vivian Mazón Zuleta, Universidad de Antioquia",
          "José Dionisio Calderón, IE San Juan Bosco",
          "Proyecto Literatura para el Diálogo Social, Universidad EAFIT",
        ],
        images: [
          "./Pieza_LPDS_final-01.jpg",
          "./IMG_20251007_151206177_HDR.jpg",
        ],
      },
      {
        id: "2",
        name: "Jornada de Literatura Aplicada",
        organization: "Universidad EAFIT",
        description: "Articulaciones, panorama y alcances",
        date: "25 de noviembre de 2025",
        location: "Universidad EAFIT",
        participants: [
          "Lina Marcela Trigos, Universidad del Norte",
          "Wendy Vera, Biblioteca Comunitaria Sueños de Papel",
          "Andrés Vásquez, Universidad EAFIT",
          "Júlder Gómez, Universidad",
          "Daniel Clavijo, Universidad EAFIT",
        ],
        images: [
          "./Esquema_literatura.png",
        ],
      },
    ],
  })
  
  const [expandedId, setExpandedId] = useState<string | null>(null)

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
  const toggleExpanded = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
      <Navbar />
       <main className="min-h-screen py-16 px-6">
        <div className="max-w-7xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {activities.map((activity) => {
              const isExpanded = expandedId === activity.id
              return (
                <div
                  key={activity.id}
                  className="rounded-sm overflow-hidden border transition-all hover:shadow-lg flex flex-col"
                  style={{ borderColor: `${theme.primaryColor}20`, backgroundColor: theme.backgroundColor }}
                >
                  {activity.images && activity.images.length > 0 && (
                    <div className="relative">
                      {activity.images.length === 1 ? (
                        <img
                          src={activity.images[0] || "/placeholder.svg"}
                          alt={activity.name}
                          className="w-full h-48 object-cover"
                        />
                      ) : (
                        <Carousel className="w-full">
                          <CarouselContent>
                            {activity.images.map((img, idx) => (
                              <CarouselItem key={idx}>
                                <img
                                  src={img || "/placeholder.svg"}
                                  alt={`${activity.name} - ${idx + 1}`}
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

                  <div className="p-5 space-y-3 flex flex-col flex-grow">
                    <h3
                      className="text-lg font-bold leading-tight"
                      style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                    >
                      {activity.name}
                    </h3>
                    {activity.organization && (
                      <p className="text-sm font-medium opacity-70" style={{ color: theme.textColor }}>
                        {activity.organization}
                      </p>
                    )}

                    <div className="flex-grow">
                      <p className="text-sm leading-relaxed" style={{ color: theme.textColor }}>
                        {activity.description}
                      </p>
                    </div>

                    <div
                      className="flex flex-wrap gap-1 text-xs opacity-70 pt-2 border-t"
                      style={{ borderColor: `${theme.primaryColor}15` }}
                    >
                      {activity.date && <span>{activity.date}</span>}
                      {activity.location && <span>•</span>}
                      {activity.location && <span>{activity.location}</span>}
                    </div>

                    {activity.participants && activity.participants.length > 0 && (
                      <div className="pt-2 border-t" style={{ borderColor: `${theme.primaryColor}15` }}>
                        <button
                          onClick={() => toggleExpanded(activity.id)}
                          className="text-sm font-medium transition-opacity hover:opacity-70 w-full text-left flex items-center justify-between"
                          style={{ color: theme.vibrantColor }}
                        >
                          <span className="text-xs font-semibold opacity-70" style={{ color: theme.textColor }}>
                            Participantes
                          </span>
                          <span className="text-xs">{isExpanded ? "Ver menos" : "Leer más"}</span>
                        </button>

                        {isExpanded && (
                          <ul className="text-xs space-y-1 opacity-70 mt-2" style={{ color: theme.textColor }}>
                            {activity.participants.map((participant, idx) => (
                              <li key={idx} className="leading-tight">
                                • {participant}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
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

