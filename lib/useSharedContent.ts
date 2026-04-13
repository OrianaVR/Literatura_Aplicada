"use client"

import { useState, useEffect } from "react"
import { getSharedData, STORAGE_KEYS } from "@/lib/storage"

export interface PageSection {
  heading: string
  content: string
}

export interface PageMember {
  name: string
  collage: string
  descripcion: string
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
  doi?: string
  keywords?: string
  journal?: string
  location?: string
  participants?: string[]
  images?: string[]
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
    title: "Integrantes de nuestra Red ",
    description: "",
    sections: [],
    members: [
      {
        name: "Dr. Juan Pablo Pino Posada ",
        collage: "Universidad EAFIT",
        descripcion: "Docente investigador de la Universidad Eafit. Doctor en Literatura de la Universidad de Hamburgo (Alemania), magíster en Literatura y profesional en Filosofía de la Universidad de Antioquia (Medellín, Colombia). ",
        image: "./Foto_Juan_Pablo.png",
      },
      {
        name: "Dr. Daniel Clavijo Tavera ",
        collage: "Universidad EAFIT",
        descripcion: "Comunicador social y periodista. Doctor en Humanidades de la Universidad EAFIT, magíster en Hermenéutica Literaria de la Misma Universidad y magíster en Literatura de la Pontificia Universidad Javeriana. ",
        image: "./Foto_Daniel_Clavijo.jpg",
      },
      {
        name: "Matilda Lara Viana",
        collage: "Universidad EAFIT",
        descripcion: "Profesional en Literatura de la Universidad EAFIT. Estudiante de la Maestría en Estudios Humanísticos de la misma Universidad. Investigadora en divulgación científica. ",
        image: "./Foto_Matilda.png",
      },
      {
        name: "Luisa Fernanda Montoya",
        collage: "Universidad EAFIT",
        descripcion: "Profesional en Literatura y antigua miembro del Semillero en Narrativas y Hermenéutica Literaria, así como del proyecto Literatura, Vida Buena y Convivencia.  ",
        image: "./Foto_LuisaMontoya.jpeg",
      },
    ],
    media: [],
  },
  proyectos: {
    title: "Proyectos de Literatura Aplicada",
    description: "Conoce una serie de proyectos que emplean la literatura en escenarios pedagógicos, terapéuticos o sociopolíticos, que dan cuenta de las posibilidades de las prácticas literarias para beneficio de individuos y comunidades.",
    sections: [],
    members: [],
    media: [],
    categories: ["Proyectos Pedagógicos", "Proyectos Terapéuticos", "Proyectos Sociopolíticos"],
    items: [
      {
        id: "1",
        name: "The Reader.org",
        organization: "The Reader Organization",
        description: "Conoce una serie de proyectos que emplean la literatura en escenarios pedagógicos, terapéuticos o sociopolíticos, que dan cuenta de las posibilidades de las prácticas literarias para beneficio de individuos y comunidades.",
        date: "2024",
        country: "Reino Unido",
        link: "https://www.thereader.org.uk/",
        category: "Proyectos Terapéuticos",
        image: "/foto_proyecto1.png",
      },
    ],
  },
  produccion: {
    title: "Producción Académica",
    description: "Conoce una serie de textos académicos que reflexionan alrededor de la noción de literatura aplicada o que de qué manera las prácticas literarias inciden en distintos escenarios de la vida práctica.",
    sections: [],
    members: [],
    media: [],
    categories: ["Artículos", "Capítulos", "Libros", "Divulgación"],
    items: [
      {
        id: "1",
        name: "Sedative Power of Poetry: Study of Julia Darling's 'The Poetry Cure'",
        author: "Salloom, A. T.",
        summary: "Expresar los sentimientos de forma creativa ayuda a la mayoría de los pacientes a afrontar las vicisitudes de la vida y puede ser un salvavidas para los pacientes. Este estudio tiene como objetivo analizar los aspectos curativos de la poesía en 'The Poetry Cure' de Julia Darling.",
        description: "",
        date: "2021",
        country: "Iraq",
        link: "https://doi.org/10.5281/zenodo.4556183",
        category: "Artículos",
        doi: "10.5281/zenodo.4556183",
        journal: "Utopía y Praxis Latinoamericana",
        keywords: "life-save poems, sedative power, Julia Darling, poder sedativo, poemas que salvan vidas, terapia de poesía",
        image: "/img_evidencia_sedative.jpg",
      },
      {
        id: "2",
        name: "Implementing Developmental Bibliotherapy to Manage Anger in Students With Learning Disabilities",
        author: "Kaymaz, Çiğdem; Bayhan, Pinar",
        summary: "Los estudiantes con dificultades específicas de aprendizaje (SLD) a veces experimentan ira, que puede afectar negativamente su desempeño académico y relaciones sociales si no se maneja adecuadamente. La biblioterapia es un método efectivo para el manejo de la ira.",
        description: "",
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
        summary: "La biblioterapia es una técnica que invita a los niños a verse a sí mismos en los personajes de la literatura infantil cuidadosamente seleccionada con la intención de hacer conexiones, desarrollar empatía, desarrollar habilidades sociales, procesar situaciones difíciles y más.",
        description: "",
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
        summary: "El duelo es un proceso complejo y dinámico que influye en individuos de todas las edades. Este artículo proporciona una descripción general de los constructos históricos y contemporáneos del asesoramiento de duelo. La biblioterapia, una herramienta de asesoramiento creativa, se presenta como una intervención apropiada al asesorar a clientes en duelo.",
        description: "",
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
        summary: "El artículo tiene como objetivo señalar las posibilidades de desarrollar el pensamiento crítico en los niños mediante la realización de talleres de biblioterapia en la biblioteca, basados en la plantilla de un cuento infantil tradicional. Se presenta como parte del proyecto Erasmus+ Traditional children's stories for a common future - TRACE.",
        description: "",
        date: "2023",
        country: "Eslovenia",
        link: "https://doi.org/10.55741/knj.67.1-2.7",
        category: "Artículos",
        doi: "10.55741/knj.67.1-2.7",
        journal: "Library / Knjižnica",
        keywords: "bibliotherapy in the library, critical thinking, methods, traditional stories",
        image: "/img_evidencia_developing.jpg",
      },
      {
        id: "6",
        name: "Effect of forgiveness-based bibliotherapy on forgiveness, self-esteem and psychological symptoms in nursing students",
        author: "Avci, Dilek; Kuzu, Sila",
        summary: "Aunque el perdón es una virtud crucial tanto para el autocuidado de las enfermeras como para la atención holística del paciente, la educación sobre el perdón está poco representada en la mayoría de los planes de estudio de enfermería. Este estudio evalúa el efecto de la biblioterapia en el perdón, la autoestima, la depresión, la ansiedad y el estrés en estudiantes de enfermería.",
        description: "",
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
  },
  actividades: {
    title: "Actividades de la Red",
    description: "Conoce los distintos escenarios académicos que hemos promovido o en los que hemos participado para posicionar y profundizar en las implicaciones y alcances de la literatura aplicada.. ",
    sections: [],
    members: [],
    media: [],
    categories: ["Jornadas", "Coloquios", "Congresos", "Seminarios"],
    items: [
      {
        id: "1",
        name: "II Jornada de Literatura Aplicada",
        organization: "Universidad EAFIT",
        description: "Un escenario para el impulso del trabajo en red, la exploración de alianzas y la conversación sostenida alrededor de las posibilidades de incidencia de la literatura.",
        date: "7 de octubre de 2025",
        country: "Colombia",
        link: "",
        category: "Jornadas",
        location: "Universidad EAFIT, Medellín",
        participants: [
          "José Sánchez Carbó, Universidad Ibero Puebla (Méx.)",
          "Sneider Saavedra Rey, Universidad",
          "Jorge Manuel Escobar, Universidad Nacional de Colombia sede Medellín",
          "Vivian Mazón Zuleta, Universidad de Antioquia",
          "José Dionisio Calderón, IE San Juan Bosco",
          "Proyecto Literatura para el Diálogo Social, Universidad EAFIT",
        ],
        images: ["./Pieza_LPDS_final-01.jpg", "./IMG_20251007_151206177_HDR.jpg"],
        image: "./Pieza_LPDS_final-01.jpg",
      },
      {
        id: "2",
        name: "Jornada de Literatura Aplicada",
        organization: "Universidad EAFIT",
        description: "Articulaciones, panorama y alcances",
        date: "25 de noviembre de 2025",
        country: "Colombia",
        link: "",
        category: "Jornadas",
        location: "Universidad EAFIT",
        participants: [
          "Lina Marcela Trigos, Universidad del Norte",
          "Wendy Vera, Biblioteca Comunitaria Sueños de Papel",
          "Andrés Vásquez, Universidad EAFIT",
          "Júlder Gómez, Universidad",
          "Daniel Clavijo, Universidad EAFIT",
        ],
        images: ["./Esquema_literatura.png"],
        image: "./Esquema_literatura.png",
      },
    ],
  },
}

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
