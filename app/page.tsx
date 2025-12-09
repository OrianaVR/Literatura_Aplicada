"use client"

import { Navbar } from "@/components/navbar"
import { useTheme } from "@/components/theme-provider"
import Link from "next/link"

export default function Home() {
  const { theme, isLoaded } = useTheme()

  if (!isLoaded) {
    return <div style={{ backgroundColor: "#faf8f6", minHeight: "100vh" }} />
  }

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
      <Navbar />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-32 text-center px-6">
          <div className="max-w-3xl mx-auto">
            <h1
              className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
            >
              Red Internacional de Literatura Aplicada
            </h1>
            <p
              className="text-lg md:text-xl mb-12 leading-relaxed opacity-75"
              style={{ fontFamily: theme.bodyFont, color: theme.textColor }}
            >
              Un escenario académico de conversación, investigación y acción alrededor de las posibilidades de incidencia de la literatura.            </p>
            <button
              className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm shadow-sm hover:shadow-md"
              style={{
                backgroundColor: theme.vibrantColor,
                color: "#fff",
              }}
            >
              Explorar
            </button>
          </div>
        </section>

        {/* Featured Sections */}
        <section className="py-24 px-6 bg-opacity-5" style={{ backgroundColor: `${theme.primaryColor}08` }}>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {[
                {
                  title: "Proyectos de literatura aplicada",
                  description: "Explora una serie de proyectos alrededor del mundo que buscan, a través de las prácticas literarias, transformar las subjetividades y las colectividades.",
                  icon: "📚",
                },
                {
                  title: "Producción académica",
                  description: "Explora una selección de publicaciones académicas en torno a la teoría y la conceptualización de la literatura aplicada y la evaluación de las prácticas literarias empleadas para distintos propósitos de la actividad humana. ",
                  icon: "📖",
                },
                {
                  title: "Actividades de la Red",
                  description: "Trabajamos colaborativamente a partir del intercambio de conocimiento y de experiencias para ampliar la comprensión y fortalecer las posibilidades de incidencia de la literatura. ",
                  icon: "🌍",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-8 rounded-sm border transition-all hover:shadow-lg hover:border-opacity-100"
                  style={{
                    borderColor: `${theme.vibrantColor}40`,
                  }}
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: theme.bodyFont, color: theme.textColor, lineHeight: "1.6" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="text-4xl md:text-5xl font-bold mb-8"
              style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
            >
              Únete a la red
            </h2>
            <p className="text-lg mb-8 opacity-75" style={{ fontFamily: theme.bodyFont, color: theme.textColor }}>
              Sé parte de una comunidad global de investigadores y entusiastas de la literatura aplicada
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/proyectos"
                className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm shadow-sm hover:shadow-md"
                style={{
                  backgroundColor: theme.vibrantColor,
                  color: "#fff",
                }}
              >
                Ver Proyectos
              </Link>
              <Link
                href="/produccion"
                className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm border"
                style={{
                  borderColor: theme.vibrantColor,
                  color: theme.vibrantColor,
                }}
              >
                Ver Producciones
              </Link>

              <Link
                href="/actividades"
                className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm shadow-sm hover:shadow-md"
                style={{
                  backgroundColor: theme.vibrantColor,
                  color: "#fff",
                }}
              >
                Ver Actividades
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="py-12 px-6 border-t"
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
