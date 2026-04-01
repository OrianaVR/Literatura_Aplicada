"use client"

import { useTheme } from "@/components/theme-provider"
import { useState, useEffect } from "react"
import { getSharedData, setSharedData, STORAGE_KEYS } from "@/lib/storage"

interface PageContent {
  [key: string]: {
    title: string
    description: string
    sections: Array<{ heading: string; content: string }>
    members?: Array<{ name: string; role: string; image: string }>
    media?: Array<{ type: "image" | "video"; url: string; caption: string }>
    items?: Array<{
      id: string
      image: string
      name: string
      organization?: string
      description: string
      date: string
      country: string
      link: string
      category: string
      author?: string
      summary?: string
    }>
    categories?: string[]
  }
}

const defaultContent: PageContent = {
  home: {
    title: "Red Internacional de Literatura Aplicada",
    description:
      "Plataforma dedicada a la investigación, análisis y aplicación de la literatura en contextos contemporáneos",
    sections: [
      {
        heading: "Investigación",
        content: "Estudios académicos sobre la aplicación de literatura en diferentes contextos",
      },
      {
        heading: "Publicaciones",
        content: "Acceso a artículos, ensayos y trabajos científicos de nuestros miembros",
      },
      {
        heading: "Comunidad",
        content: "Conecta con expertos y estudiosos de la literatura aplicada alrededor del mundo",
      },
    ],
    members: [],
    media: [],
  },
  about: {
    title: "Acerca de nosotros",
    description:
      "La RILA es una plataforma dedicada a la investigación y análisis de cómo la literatura se aplica en contextos contemporáneos.",
    sections: [],
    members: [
      { name: "Dr. Juan Pérez", role: "Director General", image: "/director-literatura.jpg" },
      { name: "Dra. María García", role: "Coordinadora de Investigación", image: "/coordinadora.jpg" },
      { name: "Prof. Carlos López", role: "Asesor Académico", image: "/profesor.png" },
    ],
    media: [],
  },
  proyectos: {
    title: "Proyectos de Literatura Aplicada",
    description: "Conoce nuestros proyectos pedagógicos, terapéuticos y sociopolíticos.",
    sections: [],
    members: [],
    media: [],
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
        image: "https://via.placeholder.com/300x200?text=The+Reader",
      },
    ],
  },
  produccion: {
    title: "Producción Académica",
    description: "Explora publicaciones, artículos y libros de nuestros investigadores.",
    sections: [],
    members: [],
    media: [],
    categories: ["Artículos", "Libros", "Ensayos", "Investigaciones"],
    items: [
      {
        id: "1",
        name: "Demencia en las mentes de los personajes y los lectores",
        author: "Arts & Humanities Research Council",
        summary: "Estudio sobre cómo la literatura refleja y explora la demencia.",
        description: "Estudio sobre cómo la literatura refleja y explora la demencia.",
        date: "2023",
        country: "Reino Unido",
        link: "https://example.com",
        category: "Investigaciones",
        image: "https://via.placeholder.com/300x200?text=Demencia",
      },
    ],
  },
  actividades: {
    title: "Actividades de la Red",
    description: "Eventos, encuentros y jornadas realizadas por la red.",
    sections: [],
    members: [],
    media: [],
    categories: ["Jornadas", "Coloquios", "Congresos", "Seminarios"],
    items: [
      {
        id: "1",
        name: "Jornada de Literatura Aplicada",
        organization: "Universidad EAFIT",
        description: "Encuentro académico sobre aplicaciones contemporáneas de la literatura.",
        date: "2024",
        country: "Colombia",
        link: "https://www.eafit.edu.co/",
        category: "Jornadas",
        image: "https://via.placeholder.com/300x300?text=Jornada+2024",
      },
    ],
  },
}

export function ContentEditor() {
  const { theme } = useTheme()
  const [pages, setPages] = useState<PageContent>(defaultContent)
  const [selectedPage, setSelectedPage] = useState("home")
  const [activeTab, setActiveTab] = useState<"info" | "sections" | "members" | "items">("info")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const [loading, setLoading] = useState(true)

  // Cargar contenido desde el servidor al montar
  useEffect(() => {
    getSharedData<PageContent>(STORAGE_KEYS.CONTENT, defaultContent).then((data) => {
      // Merge para asegurarnos de que todas las páginas existen
      setPages({ ...defaultContent, ...data })
      setLoading(false)
    })
  }, [])

  const currentPage = pages[selectedPage]

  const handleSave = async () => {
    setSaving(true)
    setSaveError(false)
    const ok = await setSharedData(STORAGE_KEYS.CONTENT, pages)
    setSaving(false)
    if (ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } else {
      setSaveError(true)
      setTimeout(() => setSaveError(false), 4000)
    }
  }

  const updatePageField = (field: "title" | "description", value: string) => {
    setPages({
      ...pages,
      [selectedPage]: { ...currentPage, [field]: value },
    })
  }

  const updateSection = (index: number, field: "heading" | "content", value: string) => {
    const updated = [...(currentPage.sections || [])]
    updated[index] = { ...updated[index], [field]: value }
    setPages({ ...pages, [selectedPage]: { ...currentPage, sections: updated } })
  }

  const addSection = () => {
    const sections = [...(currentPage.sections || []), { heading: "", content: "" }]
    setPages({ ...pages, [selectedPage]: { ...currentPage, sections } })
  }

  const removeSection = (index: number) => {
    const sections = (currentPage.sections || []).filter((_, i) => i !== index)
    setPages({ ...pages, [selectedPage]: { ...currentPage, sections } })
  }

  const updateMember = (index: number, field: "name" | "role" | "image", value: string) => {
    const members = [...(currentPage.members || [])]
    members[index] = { ...members[index], [field]: value }
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const addMember = () => {
    const members = [...(currentPage.members || []), { name: "", role: "", image: "" }]
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const removeMember = (index: number) => {
    const members = (currentPage.members || []).filter((_, i) => i !== index)
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const updateItem = (index: number, field: string, value: string) => {
    const items = [...(currentPage.items || [])]
    items[index] = { ...items[index], [field]: value }
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const addItem = () => {
    const newItem: any = {
      id: Date.now().toString(),
      image: "",
      name: "",
      description: "",
      date: new Date().getFullYear().toString(),
      country: "",
      link: "",
      category: currentPage.categories?.[0] || "",
    }
    if (selectedPage === "produccion") {
      newItem.author = ""
      newItem.summary = ""
    } else {
      newItem.organization = ""
    }
    const items = [...(currentPage.items || []), newItem]
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const removeItem = (index: number) => {
    const items = (currentPage.items || []).filter((_, i) => i !== index)
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const pageLabels: Record<string, string> = {
    home: "Inicio",
    about: "Acerca de",
    proyectos: "Proyectos",
    produccion: "Producción Académica",
    actividades: "Actividades",
  }

  const getTabs = () => {
    const baseTabs: Array<"info" | "sections" | "members" | "items"> = ["info"]
    if (selectedPage !== "proyectos" && selectedPage !== "produccion" && selectedPage !== "actividades") {
      baseTabs.push("sections")
    }
    if (selectedPage === "about") baseTabs.push("members")
    if (["proyectos", "produccion", "actividades"].includes(selectedPage)) baseTabs.push("items")
    return baseTabs
  }

  const getTabLabel = (tab: string) => {
    if (tab === "info") return "Información"
    if (tab === "sections") return "Secciones"
    if (tab === "members") return "Equipo"
    if (tab === "items") {
      if (selectedPage === "proyectos") return "Proyectos"
      if (selectedPage === "produccion") return "Documentos"
      if (selectedPage === "actividades") return "Eventos"
    }
    return ""
  }

  const inputStyle = {
    borderColor: `${theme.accentColor}40`,
    backgroundColor: theme.backgroundColor,
    color: theme.textColor,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="opacity-50" style={{ color: theme.textColor }}>Cargando contenido del servidor...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: theme.headingFont, color: theme.primaryColor }}>
          Gestor de Contenido
        </h2>
        <p className="text-sm opacity-60 mb-2" style={{ color: theme.textColor }}>
          Edita el contenido de cada página
        </p>

        {/* Aviso compartido */}
        <div
          className="flex items-start gap-3 p-4 rounded-sm border text-sm mb-8"
          style={{ borderColor: `${theme.accentColor}40`, backgroundColor: `${theme.accentColor}10` }}
        >
          <span style={{ color: theme.accentColor }}>🌐</span>
          <p style={{ color: theme.textColor, opacity: 0.8 }}>
            Al guardar, el contenido se actualiza para <strong>todos los visitantes</strong> del sitio.
          </p>
        </div>

        {/* Selector de página */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {Object.keys(pages)
            .filter((page) => pageLabels[page])
            .map((page) => (
              <button
                key={page}
                onClick={() => { setSelectedPage(page); setActiveTab("info") }}
                className="px-5 py-2 rounded-sm font-medium text-sm transition-all whitespace-nowrap"
                style={{
                  backgroundColor: selectedPage === page ? theme.primaryColor : `${theme.primaryColor}08`,
                  color: selectedPage === page ? theme.backgroundColor : theme.primaryColor,
                }}
              >
                {pageLabels[page]}
              </button>
            ))}
        </div>

        {/* Sub-tabs */}
        <div className="flex gap-2 mb-8 border-b" style={{ borderColor: `${theme.primaryColor}20` }}>
          {getTabs().map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-3 font-medium text-sm transition-colors border-b-2"
              style={{
                color: activeTab === tab ? theme.primaryColor : theme.textColor,
                borderColor: activeTab === tab ? theme.primaryColor : "transparent",
              }}
            >
              {getTabLabel(tab)}
            </button>
          ))}
        </div>

        {/* Tab: Info */}
        {activeTab === "info" && (
          <div className="space-y-6 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <div>
              <label className="block font-semibold mb-2" style={{ color: theme.primaryColor }}>
                Título Principal
              </label>
              <input
                type="text"
                value={currentPage.title}
                onChange={(e) => updatePageField("title", e.target.value)}
                className="w-full p-3 border rounded-sm focus:outline-none"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="block font-semibold mb-2" style={{ color: theme.primaryColor }}>
                Descripción
              </label>
              <textarea
                value={currentPage.description}
                onChange={(e) => updatePageField("description", e.target.value)}
                className="w-full h-32 p-3 border rounded-sm focus:outline-none resize-none"
                style={inputStyle}
              />
            </div>
          </div>
        )}

        {/* Tab: Sections */}
        {activeTab === "sections" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.sections || []).map((section, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input
                  type="text"
                  placeholder="Encabezado de la sección"
                  value={section.heading}
                  onChange={(e) => updateSection(i, "heading", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold"
                  style={inputStyle}
                />
                <textarea
                  placeholder="Contenido de la sección"
                  value={section.content}
                  onChange={(e) => updateSection(i, "content", e.target.value)}
                  className="w-full h-24 p-2 border rounded-sm focus:outline-none resize-none text-sm"
                  style={inputStyle}
                />
                <button
                  onClick={() => removeSection(i)}
                  className="text-sm px-3 py-1 rounded-sm transition-all hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}
                >
                  Eliminar
                </button>
              </div>
            ))}
            <button
              onClick={addSection}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm transition-all"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}
            >
              + Agregar nueva sección
            </button>
          </div>
        )}

        {/* Tab: Members */}
        {activeTab === "members" && selectedPage === "about" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.members || []).map((member, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input type="text" placeholder="Nombre" value={member.name}
                  onChange={(e) => updateMember(i, "name", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold" style={inputStyle} />
                <input type="text" placeholder="Cargo" value={member.role}
                  onChange={(e) => updateMember(i, "role", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <input type="text" placeholder="URL de imagen" value={member.image}
                  onChange={(e) => updateMember(i, "image", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <button onClick={() => removeMember(i)}
                  className="text-sm px-3 py-1 rounded-sm transition-all hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}>
                  Eliminar
                </button>
              </div>
            ))}
            <button onClick={addMember}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm transition-all"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}>
              + Agregar miembro
            </button>
          </div>
        )}

        {/* Tab: Items */}
        {activeTab === "items" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.items || []).map((item, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input type="text" placeholder="Imagen (URL)" value={item.image}
                  onChange={(e) => updateItem(i, "image", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <input type="text" placeholder="Nombre/Título" value={item.name}
                  onChange={(e) => updateItem(i, "name", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold" style={inputStyle} />

                {selectedPage === "produccion" ? (
                  <>
                    <input type="text" placeholder="Autor" value={item.author || ""}
                      onChange={(e) => updateItem(i, "author", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <textarea placeholder="Resumen" value={item.summary || ""}
                      onChange={(e) => updateItem(i, "summary", e.target.value)}
                      className="w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                  </>
                ) : (
                  <>
                    <input type="text" placeholder="Organización" value={item.organization || ""}
                      onChange={(e) => updateItem(i, "organization", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <textarea placeholder="Descripción" value={item.description}
                      onChange={(e) => updateItem(i, "description", e.target.value)}
                      className="w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                  </>
                )}

                <input type="text" placeholder="País" value={item.country || ""}
                  onChange={(e) => updateItem(i, "country", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <input type="text" placeholder="Enlace (URL)" value={item.link || ""}
                  onChange={(e) => updateItem(i, "link", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <input type="text" placeholder="Año" value={item.date}
                  onChange={(e) => updateItem(i, "date", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />

                {currentPage.categories && (
                  <select value={item.category} onChange={(e) => updateItem(i, "category", e.target.value)}
                    className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle}>
                    {currentPage.categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                )}

                <button onClick={() => removeItem(i)}
                  className="text-sm px-3 py-1 rounded-sm transition-all hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}>
                  Eliminar
                </button>
              </div>
            ))}
            <button onClick={addItem}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm transition-all"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}>
              + Agregar nuevo{" "}
              {selectedPage === "proyectos" ? "proyecto" : selectedPage === "produccion" ? "documento" : "evento"}
            </button>
          </div>
        )}

        {/* Guardar global */}
        <div className="flex flex-col items-end gap-2 mt-8">
          {saveError && (
            <p className="text-sm text-red-500">
              ⚠ Error al guardar en el servidor. Verifica tu conexión.
            </p>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-3 rounded-sm font-medium transition-all hover:opacity-80 disabled:opacity-50"
            style={{
              backgroundColor: saved ? theme.secondaryColor : theme.vibrantColor,
              color: "#fff",
            }}
          >
            {saving ? "Guardando..." : saved ? "✓ Guardado para todos" : "Guardar Cambios para todos"}
          </button>
        </div>
      </div>
    </div>
  )
}
