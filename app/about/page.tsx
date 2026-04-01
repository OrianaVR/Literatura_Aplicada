"use client"

import { Navbar } from "@/components/navbar"
import { useTheme } from "@/components/theme-provider"
import { useSharedContent } from "@/lib/useSharedContent"

export default function AboutPage() {
  const { theme, isLoaded } = useTheme()
  const { content: pageData, loading } = useSharedContent("about")

  if (!isLoaded || loading) return <div style={{ backgroundColor: "#faf8f6", minHeight: "100vh" }} />

  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
      <Navbar />

      <main className="min-h-screen py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Title */}
          <h1
            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
          >
            {pageData.title}
          </h1>

          {/* Description */}
          <div className="prose max-w-none mb-16">
            <p
              className="text-lg leading-relaxed mb-12"
              style={{ fontFamily: theme.bodyFont, color: theme.textColor, lineHeight: "1.8" }}
            >
              {pageData.description}
            </p>
          </div>

          {/* Members Section */}
          {pageData.members && pageData.members.length > 0 && (
            <div className="mb-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {pageData.members.map((member: any, i) => (
                  <div
                    key={i}
                    className="text-center p-6 rounded-sm border transition-all hover:shadow-lg"
                    style={{ borderColor: `${theme.primaryColor}20` }}
                  >
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-50 h-50 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm opacity-70" style={{ fontFamily: theme.bodyFont, color: theme.textColor }}>
                      {member.collage}
                    </p>
                    <p className="mt-4 text-left" style={{ fontFamily: theme.bodyFont, color: theme.textColor }}>
                      {member.descripcion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Sections */}
          {pageData.sections && pageData.sections.length > 0 && (
            <div className="space-y-12">
              {pageData.sections.map((section, i) => (
                <div key={i}>
                  <h2
                    className="text-3xl font-bold mb-4"
                    style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
                  >
                    {section.heading}
                  </h2>
                  <p
                    className="text-lg leading-relaxed"
                    style={{ fontFamily: theme.bodyFont, color: theme.textColor, lineHeight: "1.8" }}
                  >
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Media Section */}
          {pageData.media && pageData.media.length > 0 && (
            <div className="mt-20">
              <h2
                className="text-3xl font-bold mb-8"
                style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}
              >
                Galería
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {pageData.media.map((item, i) => (
                  <div key={i} className="rounded-sm overflow-hidden">
                    {item.type === "image" && (
                      <>
                        <img
                          src={item.url || "/placeholder.svg"}
                          alt={item.caption}
                          className="w-full h-64 object-cover rounded-sm"
                        />
                        {item.caption && (
                          <p className="mt-2 text-sm opacity-70" style={{ color: theme.textColor }}>
                            {item.caption}
                          </p>
                        )}
                      </>
                    )}
                    {item.type === "video" && (
                      <>
                        <div
                          className="w-full h-64 bg-gray-900 rounded-sm flex items-center justify-center"
                          dangerouslySetInnerHTML={{ __html: item.url }}
                        />
                        {item.caption && (
                          <p className="mt-2 text-sm opacity-70" style={{ color: theme.textColor }}>
                            {item.caption}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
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
