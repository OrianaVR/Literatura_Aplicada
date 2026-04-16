"use client"

import { useTheme } from "@/components/theme-provider"
import { useState, useEffect, useRef, useCallback } from "react"
import { getSharedData, setSharedData, STORAGE_KEYS } from "@/lib/storage"
import { defaultPages, type AllPages } from "@/lib/useSharedContent"

// ─── Image Compression Helper ─────────────────────────────────────────────────
// Redimensiona y comprime la imagen antes de convertir a base64
// para no exceder el límite de almacenamiento de Redis (~1MB por valor).

const MAX_WIDTH = 1200   // px máximo
const MAX_HEIGHT = 1200  // px máximo
const JPEG_QUALITY = 0.75 // 75% calidad JPEG

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = (e) => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        let { width, height } = img

        // Escalar manteniendo proporción
        if (width > MAX_WIDTH || height > MAX_HEIGHT) {
          const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height)
          width = Math.round(width * ratio)
          height = Math.round(height * ratio)
        }

        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")
        if (!ctx) { reject(new Error("Canvas not supported")); return }
        ctx.drawImage(img, 0, 0, width, height)

        // Usar JPEG para fotos (menor tamaño), PNG solo si hay transparencia
        const isPng = file.type === "image/png"
        const dataUrl = isPng
          ? canvas.toDataURL("image/png")
          : canvas.toDataURL("image/jpeg", JPEG_QUALITY)

        // Si png comprimido pesa más que jpeg, usar jpeg de todas formas
        const jpeg = canvas.toDataURL("image/jpeg", JPEG_QUALITY)
        resolve(dataUrl.length <= jpeg.length ? dataUrl : jpeg)
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  })
}

// ─── Multi-Image Uploader Component ──────────────────────────────────────────

interface MultiImageUploaderProps {
  images: string[]
  onChange: (images: string[]) => void
  primaryColor: string
  accentColor: string
  vibrantColor: string
  backgroundColor: string
  textColor: string
}

function MultiImageUploader({
  images,
  onChange,
  primaryColor,
  accentColor,
  vibrantColor,
  backgroundColor,
  textColor,
}: MultiImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [urlInput, setUrlInput] = useState("")
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return
      setUploading(true)
      const newImages: string[] = []
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue
        try {
          const b64 = await compressImage(file)
          newImages.push(b64)
        } catch {
          // skip failed files
        }
      }
      onChange([...images, ...newImages])
      setUploading(false)
    },
    [images, onChange]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const handleAddUrl = () => {
    const trimmed = urlInput.trim()
    if (!trimmed) return
    onChange([...images, trimmed])
    setUrlInput("")
  }

  const handleRemove = (idx: number) => {
    const updated = images.filter((_, i) => i !== idx)
    onChange(updated)
    if (previewIndex === idx) setPreviewIndex(null)
  }

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return
    const updated = [...images]
    const [item] = updated.splice(from, 1)
    updated.splice(to, 0, item)
    onChange(updated)
  }

  const borderColor = `${primaryColor}30`
  const softBg = `${primaryColor}08`

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: primaryColor }}>
        Fotos del carrusel
      </label>

      {/* Drop zone */}
      <div
        className="relative border-2 border-dashed rounded-sm p-5 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer"
        style={{
          borderColor: dragging ? primaryColor : borderColor,
          backgroundColor: dragging ? `${primaryColor}10` : softBg,
        }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <span className="text-2xl">📷</span>
        {uploading ? (
          <p className="text-sm opacity-60" style={{ color: textColor }}>Procesando imágenes...</p>
        ) : (
          <>
            <p className="text-sm font-medium" style={{ color: primaryColor }}>
              Arrastra fotos aquí o haz clic para seleccionar
            </p>
            <p className="text-xs opacity-50" style={{ color: textColor }}>
              Puedes seleccionar varias fotos a la vez · JPG, PNG, WEBP · Se comprimen automáticamente
            </p>
          </>
        )}
      </div>

      {/* URL input */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="O pega una URL de imagen..."
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddUrl()}
          className="flex-1 p-2 border rounded-sm focus:outline-none text-sm"
          style={{ borderColor, backgroundColor, color: textColor }}
        />
        <button
          onClick={handleAddUrl}
          className="px-4 py-2 rounded-sm text-sm font-medium transition-all hover:opacity-80"
          style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
        >
          Agregar
        </button>
      </div>

      {/* Preview grid */}
      {images.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs opacity-50" style={{ color: textColor }}>
            {images.length} foto{images.length !== 1 ? "s" : ""} · Usa las flechas para reordenar
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {images.map((src, idx) => (
              <div
                key={idx}
                className="relative group rounded-sm overflow-hidden border"
                style={{ borderColor, aspectRatio: "1" }}
              >
                <img
                  src={src}
                  alt={`Foto ${idx + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setPreviewIndex(previewIndex === idx ? null : idx)}
                />
                {/* Badge de posición */}
                <div
                  className="absolute top-1 left-1 text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: primaryColor, color: "#fff", fontSize: "10px" }}
                >
                  {idx + 1}
                </div>
                {/* Controles hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.45)" }}>
                  <button
                    onClick={(e) => { e.stopPropagation(); moveImage(idx, idx - 1) }}
                    disabled={idx === 0}
                    className="text-white text-xs px-1.5 py-1 rounded disabled:opacity-30 hover:bg-white/20"
                    title="Mover izquierda"
                  >◀</button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleRemove(idx) }}
                    className="text-white text-xs px-2 py-1 rounded hover:bg-red-500"
                    title="Eliminar"
                  >✕</button>
                  <button
                    onClick={(e) => { e.stopPropagation(); moveImage(idx, idx + 1) }}
                    disabled={idx === images.length - 1}
                    className="text-white text-xs px-1.5 py-1 rounded disabled:opacity-30 hover:bg-white/20"
                    title="Mover derecha"
                  >▶</button>
                </div>
              </div>
            ))}
          </div>

          {/* Expanded preview */}
          {previewIndex !== null && images[previewIndex] && (
            <div className="mt-2 rounded-sm overflow-hidden border" style={{ borderColor }}>
              <img
                src={images[previewIndex]}
                alt={`Vista previa ${previewIndex + 1}`}
                className="w-full max-h-72 object-contain"
                style={{ backgroundColor: `${primaryColor}05` }}
              />
              <p className="text-xs text-center py-1.5 opacity-50" style={{ color: textColor }}>
                Foto {previewIndex + 1} de {images.length} · Haz clic en la miniatura para cerrar
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Main Content Editor ──────────────────────────────────────────────────────

export function ContentEditor() {
  const { theme } = useTheme()
  const [pages, setPages] = useState<AllPages>(defaultPages)
  const [selectedPage, setSelectedPage] = useState("home")
  const [activeTab, setActiveTab] = useState<"info" | "sections" | "members" | "items">("info")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSharedData<AllPages>(STORAGE_KEYS.CONTENT, defaultPages).then((data) => {
      setPages({ ...defaultPages, ...data })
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
    setPages({ ...pages, [selectedPage]: { ...currentPage, [field]: value } })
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

  const updateMember = (index: number, field: string, value: string) => {
    const members = [...(currentPage.members || [])] as any[]
    members[index] = { ...members[index], [field]: value }
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const addMember = () => {
    const members = [...(currentPage.members || []), { name: "", collage: "", descripcion: "", image: "" }] as any[]
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const removeMember = (index: number) => {
    const members = (currentPage.members || []).filter((_, i) => i !== index)
    setPages({ ...pages, [selectedPage]: { ...currentPage, members } })
  }

  const updateItem = (index: number, field: string, value: any) => {
    const items = [...(currentPage.items || [])] as any[]
    items[index] = { ...items[index], [field]: value }
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const updateItemImages = (index: number, images: string[]) => {
    const items = [...(currentPage.items || [])] as any[]
    items[index] = {
      ...items[index],
      images,
      image: images[0] || "",
    }
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const addItem = () => {
    const newItem: any = {
      id: Date.now().toString(),
      image: "",
      images: [],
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
      newItem.doi = ""
      newItem.journal = ""
      newItem.keywords = ""
    } else if (selectedPage === "actividades") {
      newItem.organization = ""
      newItem.location = ""
      newItem.participants = []
    } else {
      newItem.organization = ""
    }
    setPages({ ...pages, [selectedPage]: { ...currentPage, items: [...(currentPage.items || []), newItem] } })
  }

  const removeItem = (index: number) => {
    const items = (currentPage.items || []).filter((_, i) => i !== index)
    setPages({ ...pages, [selectedPage]: { ...currentPage, items } })
  }

  const pageLabels: Record<string, string> = {
    home: "Inicio",
    about: "Integrantes",
    proyectos: "Proyectos",
    produccion: "Producción Académica",
    actividades: "Actividades",
  }

  const getTabs = () => {
    const tabs: Array<"info" | "sections" | "members" | "items"> = ["info"]
    if (!["proyectos", "produccion", "actividades"].includes(selectedPage)) tabs.push("sections")
    if (selectedPage === "about") tabs.push("members")
    if (["proyectos", "produccion", "actividades"].includes(selectedPage)) tabs.push("items")
    return tabs
  }

  const getTabLabel = (tab: string) => {
    if (tab === "info") return "Información"
    if (tab === "sections") return "Secciones"
    if (tab === "members") return "Integrantes"
    if (tab === "items") {
      if (selectedPage === "proyectos") return "Proyectos"
      if (selectedPage === "produccion") return "Documentos"
      if (selectedPage === "actividades") return "Actividades"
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
        <div className="flex items-start gap-3 p-4 rounded-sm border text-sm mb-8"
          style={{ borderColor: `${theme.accentColor}40`, backgroundColor: `${theme.accentColor}10` }}>
          <span style={{ color: theme.accentColor }}>🌐</span>
          <p style={{ color: theme.textColor, opacity: 0.8 }}>
            Al guardar, el contenido se actualiza para <strong>todos los visitantes</strong> del sitio.
          </p>
        </div>

        {/* Selector de página */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {Object.keys(pages).filter((p) => pageLabels[p]).map((page) => (
            <button key={page}
              onClick={() => { setSelectedPage(page); setActiveTab("info") }}
              className="px-5 py-2 rounded-sm font-medium text-sm transition-all whitespace-nowrap"
              style={{
                backgroundColor: selectedPage === page ? theme.primaryColor : `${theme.primaryColor}08`,
                color: selectedPage === page ? theme.backgroundColor : theme.primaryColor,
              }}>
              {pageLabels[page]}
            </button>
          ))}
        </div>

        {/* Sub-tabs */}
        <div className="flex gap-2 mb-8 border-b" style={{ borderColor: `${theme.primaryColor}20` }}>
          {getTabs().map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-4 py-3 font-medium text-sm transition-colors border-b-2"
              style={{
                color: activeTab === tab ? theme.primaryColor : theme.textColor,
                borderColor: activeTab === tab ? theme.primaryColor : "transparent",
              }}>
              {getTabLabel(tab)}
            </button>
          ))}
        </div>

        {/* Tab: Info */}
        {activeTab === "info" && (
          <div className="space-y-6 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            <div>
              <label className="block font-semibold mb-2" style={{ color: theme.primaryColor }}>Título Principal</label>
              <input type="text" value={currentPage.title}
                onChange={(e) => updatePageField("title", e.target.value)}
                className="w-full p-3 border rounded-sm focus:outline-none" style={inputStyle} />
            </div>
            <div>
              <label className="block font-semibold mb-2" style={{ color: theme.primaryColor }}>Descripción</label>
              <textarea value={currentPage.description}
                onChange={(e) => updatePageField("description", e.target.value)}
                className="w-full h-32 p-3 border rounded-sm focus:outline-none resize-none" style={inputStyle} />
            </div>
          </div>
        )}

        {/* Tab: Sections */}
        {activeTab === "sections" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.sections || []).map((section, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input type="text" placeholder="Encabezado" value={section.heading}
                  onChange={(e) => updateSection(i, "heading", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold" style={inputStyle} />
                <textarea placeholder="Contenido" value={section.content}
                  onChange={(e) => updateSection(i, "content", e.target.value)}
                  className="w-full h-24 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                <button onClick={() => removeSection(i)}
                  className="text-sm px-3 py-1 rounded-sm hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}>
                  Eliminar
                </button>
              </div>
            ))}
            <button onClick={addSection}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}>
              + Agregar sección
            </button>
          </div>
        )}

        {/* Tab: Integrantes (about) */}
        {activeTab === "members" && selectedPage === "about" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.members || []).map((member: any, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input type="text" placeholder="Nombre" value={member.name}
                  onChange={(e) => updateMember(i, "name", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold" style={inputStyle} />
                <input type="text" placeholder="Universidad / Institución" value={member.collage || ""}
                  onChange={(e) => updateMember(i, "collage", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <textarea placeholder="Descripción / Biografía" value={member.descripcion || ""}
                  onChange={(e) => updateMember(i, "descripcion", e.target.value)}
                  className="w-full h-24 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                <input type="text" placeholder="URL de foto" value={member.image || ""}
                  onChange={(e) => updateMember(i, "image", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <button onClick={() => removeMember(i)}
                  className="text-sm px-3 py-1 rounded-sm hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}>
                  Eliminar
                </button>
              </div>
            ))}
            <button onClick={addMember}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}>
              + Agregar integrante
            </button>
          </div>
        )}

        {/* Tab: Items (proyectos / produccion / actividades) */}
        {activeTab === "items" && (
          <div className="space-y-4 p-6 rounded-sm border" style={{ borderColor: `${theme.primaryColor}20` }}>
            {(currentPage.items || []).map((item: any, i) => (
              <div key={i} className="p-4 border rounded-sm space-y-3" style={{ borderColor: `${theme.primaryColor}20` }}>
                <input type="text" placeholder="Nombre / Título" value={item.name}
                  onChange={(e) => updateItem(i, "name", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold" style={inputStyle} />

                {/* ── Multi-image uploader for carousel ── */}
                <MultiImageUploader
                  images={Array.isArray(item.images) ? item.images : (item.image ? [item.image] : [])}
                  onChange={(imgs) => updateItemImages(i, imgs)}
                  primaryColor={theme.primaryColor}
                  accentColor={theme.accentColor}
                  vibrantColor={theme.vibrantColor}
                  backgroundColor={theme.backgroundColor}
                  textColor={theme.textColor}
                />

                {/* Producción académica */}
                {selectedPage === "produccion" && (
                  <>
                    <input type="text" placeholder="Autor(es)" value={item.author || ""}
                      onChange={(e) => updateItem(i, "author", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <textarea placeholder="Resumen" value={item.summary || ""}
                      onChange={(e) => updateItem(i, "summary", e.target.value)}
                      className="w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="Revista / Journal" value={item.journal || ""}
                      onChange={(e) => updateItem(i, "journal", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="DOI" value={item.doi || ""}
                      onChange={(e) => updateItem(i, "doi", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="Palabras clave" value={item.keywords || ""}
                      onChange={(e) => updateItem(i, "keywords", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="País" value={item.country || ""}
                      onChange={(e) => updateItem(i, "country", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                  </>
                )}

                {/* Proyectos */}
                {selectedPage === "proyectos" && (
                  <>
                    <input type="text" placeholder="Organización" value={item.organization || ""}
                      onChange={(e) => updateItem(i, "organization", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <textarea placeholder="Descripción" value={item.description || ""}
                      onChange={(e) => updateItem(i, "description", e.target.value)}
                      className="w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="País" value={item.country || ""}
                      onChange={(e) => updateItem(i, "country", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="Enlace (URL)" value={item.link || ""}
                      onChange={(e) => updateItem(i, "link", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                  </>
                )}

                {/* Actividades */}
                {selectedPage === "actividades" && (
                  <>
                    <input type="text" placeholder="Organización" value={item.organization || ""}
                      onChange={(e) => updateItem(i, "organization", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                    <textarea placeholder="Descripción" value={item.description || ""}
                      onChange={(e) => updateItem(i, "description", e.target.value)}
                      className="w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm" style={inputStyle} />
                    <input type="text" placeholder="Lugar / Sede" value={item.location || ""}
                      onChange={(e) => updateItem(i, "location", e.target.value)}
                      className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                  </>
                )}

                {/* Campos comunes */}
                <input type="text" placeholder="Año / Fecha" value={item.date || ""}
                  onChange={(e) => updateItem(i, "date", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />
                <input type="text" placeholder="Enlace (URL)" value={item.link || ""}
                  onChange={(e) => updateItem(i, "link", e.target.value)}
                  className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle} />

                {currentPage.categories && (
                  <select value={item.category}
                    onChange={(e) => updateItem(i, "category", e.target.value)}
                    className="w-full p-2 border rounded-sm focus:outline-none text-sm" style={inputStyle}>
                    {currentPage.categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                )}

                <button onClick={() => removeItem(i)}
                  className="text-sm px-3 py-1 rounded-sm hover:opacity-70"
                  style={{ backgroundColor: `${theme.vibrantColor}20`, color: theme.vibrantColor }}>
                  Eliminar
                </button>
              </div>
            ))}
            <button onClick={addItem}
              className="w-full px-4 py-3 rounded-sm font-medium text-sm"
              style={{ backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor }}>
              + Agregar {selectedPage === "proyectos" ? "proyecto" : selectedPage === "produccion" ? "documento" : "actividad"}
            </button>
          </div>
        )}

        {/* Guardar global */}
        <div className="flex flex-col items-end gap-2 mt-8">
          {saveError && (
            <p className="text-sm text-red-500">⚠ Error al guardar. Verifica tu conexión.</p>
          )}
          <button onClick={handleSave} disabled={saving}
            className="px-8 py-3 rounded-sm font-medium transition-all hover:opacity-80 disabled:opacity-50"
            style={{ backgroundColor: saved ? theme.secondaryColor : theme.vibrantColor, color: "#fff" }}>
            {saving ? "Guardando..." : saved ? "✓ Guardado para todos" : "Guardar Cambios para todos"}
          </button>
        </div>
      </div>
    </div>
  )
}