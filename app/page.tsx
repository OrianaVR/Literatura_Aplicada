"use client"

import { Navbar } from "@/components/navbar"
import { useTheme } from "@/components/theme-provider"
import { ArrowDown } from "lucide-react"

import Link from "next/link"

export default function Home() {
  const { theme, isLoaded } = useTheme()

  const scrollToNext = () => {
    const nextSection = document.querySelector('section:nth-of-type(2)')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!isLoaded) {
    return <div style={{ backgroundColor: "#faf8f6", minHeight: "100vh" }} />
  }

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
      <Navbar />

      <main className="min-h-screen">
        {/* Hero Section */}
              <section className="relative w-full py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          {/* Decorative line accent */}
          <div className="absolute left-0 top-0 h-px w-32 bg-gradient-to-r from-accent to-transparent opacity-60"></div>

          {/* Main Content */}
          <div className="flex flex-col items-center justify-center space-y-12 text-center max-w-4xl mx-auto">
            {/* Logo and title exact as in the image */}
            <div className="space-y-8">
              {/* Title Section - Exactly as in the reference image */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif tracking-tight text-foreground">
                <span className="block font-normal">Red internacional</span>
                <span className="block italic font-normal">
                  de <span className="font-bold not-italic">literatura</span>
                </span>
                <span className="block font-bold">aplicada</span>
              </h1>
            </div>

            {/* Subtitle / Description */}
            <div className="max-w-2xl">
              <p className="text-lg md:text-xl leading-relaxed text-foreground/80">
                Un escenario académico de conversación, investigación y acción alrededor de las posibilidades de
                incidencia de la literatura.
              </p>
            </div>

            
          <div className=" lg:mt-24 flex justify-center">
            <button
              onClick={scrollToNext}
              className="group flex flex-col items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="font-mono tracking-wider uppercase text-xs">Descubrir más</span>
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </button>
          </div>
          </div>


        </div>
        </section>
         {/* NUEVO BLOQUE: OBJETIVO / PROPÓSITO */}
            <div
              className="p-8 rounded-lg shadow-md mb-12 mx-auto text-left max-w-3xl"
              style={{
                backgroundColor: `${theme.primaryColor}10`,
                borderLeft: `6px solid ${theme.vibrantColor}`,
                fontFamily: theme.bodyFont,
              }}
            >
              <h2
                className="text-3xl font-bold mb-4"
                style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
              >
                Nuestro propósito
              </h2>

              <p className="mb-4 opacity-80" style={{ color: theme.textColor, lineHeight: "1.7" }}>
                Queremos fortalecer la incidencia de la literatura en el mundo práctico, a partir de la consolidación de un escenario académico de trabajo colaborativo, reflexión teórica y crítica e intercambio de experiencias en torno a la literatura aplicada.
              </p>

              <p className="opacity-80" style={{ color: theme.textColor, lineHeight: "1.7" }}>
                Entendemos la literatura aplicada como un conjunto de prácticas en las que se acude al acervo de obras y recursos literarios con el propósito, conscientemente instrumental, de ocasionar transformaciones en los sujetos, de manera intencionada y relativizando, más que excluyendo, el desinterés constitutivo de la experiencia estética.
              </p>
            </div>

        {/* Featured Sections */}
        <section className="py-24 px-6 bg-opacity-5" style={{ backgroundColor: `${theme.primaryColor}08` }}>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {[
                {
                  title: "Proyectos de literatura aplicada",
                  description:
                    "Explora una serie de proyectos alrededor del mundo que buscan, a través de las prácticas literarias, transformar las subjetividades y las colectividades.",
                  href: "/proyectos",
                },
                {
                  title: "Producción académica",
                  description:
                    "Explora una selección de publicaciones académicas en torno a la teoría y la conceptualización de la literatura aplicada y la evaluación de las prácticas literarias empleadas para distintos propósitos de la actividad humana.",
                  href: "/produccion",
                },
                {
                  title: "Actividades de la Red",
                  description:
                    "Trabajamos colaborativamente a partir del intercambio de conocimiento y de experiencias para ampliar la comprensión y fortalecer las posibilidades de incidencia de la literatura.",
                  href: "/actividades",
                },
              ].map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="p-8 rounded-sm border transition-all hover:shadow-lg hover:border-opacity-100 block group"
                  style={{
                    borderColor: `${theme.vibrantColor}40`,
                  }}
                >
                  <h3
                    className="text-2xl font-bold mb-3 group-hover:opacity-70"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: theme.bodyFont, color: theme.textColor, lineHeight: "1.6" }}>
                    {item.description}
                  </p>
                </Link>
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
              Contáctanos y haz parte de la Red Internacional de Literatura Aplicada.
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
                Proyectos
              </Link>
              <Link
                href="/produccion"
                className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm border"
                style={{
                  borderColor: theme.vibrantColor,
                  color: theme.vibrantColor,
                }}
              >
                Producciones
              </Link>

              <Link
                href="/actividades"
                className="px-8 py-3 text-base font-medium transition-all hover:opacity-80 rounded-sm shadow-sm hover:shadow-md"
                style={{
                  backgroundColor: theme.vibrantColor,
                  color: "#fff",
                }}
              >
               Actividades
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
