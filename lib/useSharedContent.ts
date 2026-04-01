"use client"

/**
 * useSharedContent.ts
 * 
 * Hook para que las páginas principales lean el contenido
 * desde el servidor compartido (en vez de valores hardcodeados).
 * 
 * Uso en cualquier page.tsx:
 *   const { content, loading } = useSharedContent("about")
 *   // content.title, content.members, etc.
 */

import { useState, useEffect } from "react"
import { getSharedData, STORAGE_KEYS } from "@/lib/storage"

// Tipos de contenido por página
export interface PageSection {
  heading: string
  content: string
}

export interface PageMember {
  name: string
  role: string
  image: string
}

export interface PageItem {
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
}

export interface PageData {
  title: string
  description: string
  sections: PageSection[]
  members?: PageMember[]
  media?: Array<{ type: "image" | "video"; url: string; caption: string }>
  items?: PageItem[]
  categories?: string[]
}

export interface AllPages {
  [key: string]: PageData
}

// Contenido por defecto (igual al del content-editor)
export const defaultPages: AllPages = {
  home: {
    title: "Red Internacional de Literatura Aplicada",
    description:
      "Plataforma dedicada a la investigación, análisis y aplicación de la literatura en contextos contemporáneos",
    sections: [
      { heading: "Investigación", content: "Estudios académicos sobre la aplicación de literatura en diferentes contextos" },
      { heading: "Publicaciones", content: "Acceso a artículos, ensayos y trabajos científicos de nuestros miembros" },
      { heading: "Comunidad", content: "Conecta con expertos y estudiosos de la literatura aplicada alrededor del mundo" },
    ],
    members: [],
    media: [],
  },
  about: {
    title: "Acerca de nosotros",
    description: "La RILA es una plataforma dedicada a la investigación y análisis de cómo la literatura se aplica en contextos contemporáneos.",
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

/**
 * Hook para leer el contenido de UNA página específica desde el servidor
 */
export function useSharedContent(pageKey: string) {
  const [content, setContent] = useState<PageData>(defaultPages[pageKey] || defaultPages.home)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSharedData<AllPages>(STORAGE_KEYS.CONTENT, defaultPages).then((allPages) => {
      const merged = { ...defaultPages, ...allPages }
      setContent(merged[pageKey] || defaultPages[pageKey])
      setLoading(false)
    })
  }, [pageKey])

  return { content, loading }
}

/**
 * Hook para leer el contenido de TODAS las páginas
 */
export function useAllSharedContent() {
  const [pages, setPages] = useState<AllPages>(defaultPages)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSharedData<AllPages>(STORAGE_KEYS.CONTENT, defaultPages).then((allPages) => {
      setPages({ ...defaultPages, ...allPages })
      setLoading(false)
    })
  }, [])

  return { pages, loading }
}
