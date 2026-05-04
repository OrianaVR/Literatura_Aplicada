"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "./theme-provider"
import { AdminLogin } from "./admin-login"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const { theme } = useTheme()
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const handleAdminSuccess = () => {
    setIsAdmin(true)
    setShowAdminLogin(false)
  }

  const handleLogout = () => {
    setIsAdmin(false)
    sessionStorage.removeItem("adminAuth")
  }

  return (
    <>
      {/* NAV */}
      <nav
        className="sticky top-0 z-40 border-b"
        style={{
          borderColor: `${theme.primaryColor}20`,
          backgroundColor: theme.backgroundColor,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-20">
            {/* LOGO */}
            <Link href="/" className="text-2xl font-bold tracking-tight flex items-center h-12" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <img
                src="/logo2.png"
                alt="Logo Red Internacional de Literatura Aplicada"
                style={{ height: "48px", width: "auto" }}
              />
            </Link>

            {/* MENU NORMAL - SOLO ESCRITORIO */}
            <div className="hidden md:flex items-center gap-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <Link href="/about" className="text-sm hover:opacity-60" style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
                Sobre la Red
              </Link>
              <Link href="/proyectos" className="text-sm hover:opacity-60" style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
                Proyectos
              </Link>
              <Link href="/produccion" className="text-sm hover:opacity-60" style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
                Producción
              </Link>
              <Link href="/actividades" className="text-sm hover:opacity-60" style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
                Actividades
              </Link>

              <div className="border-l" style={{ borderColor: `${theme.primaryColor}30` }} />

              {!isAdmin ? (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75"
                  style={{
                    backgroundColor: theme.primaryColor,
                    color: theme.backgroundColor,
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  Admin
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/admin"
                    className="px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75"
                    style={{
                      backgroundColor: theme.primaryColor,
                      color: theme.backgroundColor,
                      fontFamily: 'Space Grotesk, sans-serif',
                    }}
                  >
                    Panel
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75"
                    style={{
                      backgroundColor: theme.accentColor,
                      color: theme.backgroundColor,
                      fontFamily: 'Space Grotesk, sans-serif',
                    }}
                  >
                    Salir
                  </button>
                </div>
              )}
            </div>

            {/* BOTÓN HAMBURGUESA - CELULAR */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              style={{ color: theme.textColor }}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* MENU DESPLEGABLE - CELULAR */}
        {isOpen && (
          <div
            className="md:hidden px-6 pb-6 flex flex-col gap-4 animate-fadeIn"
            style={{ backgroundColor: theme.backgroundColor, fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <Link href="/about" onClick={() => setIsOpen(false)} style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
              Sobre la Red
            </Link>
            <Link href="/proyectos" onClick={() => setIsOpen(false)} style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
              Proyectos
            </Link>
            <Link href="/produccion" onClick={() => setIsOpen(false)} style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
              Producción
            </Link>
            <Link href="/actividades" onClick={() => setIsOpen(false)} style={{ color: theme.textColor, fontFamily: 'Space Grotesk, sans-serif' }}>
              Actividades
            </Link>

            {!isAdmin ? (
              <button
                onClick={() => {
                  setShowAdminLogin(true)
                  setIsOpen(false)
                }}
                className="px-5 py-2 text-sm font-medium rounded-sm"
                style={{
                  backgroundColor: theme.primaryColor,
                  color: theme.backgroundColor,
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
              >
                Admin
              </button>
            ) : (
              <>
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 text-sm font-medium rounded-sm text-center"
                  style={{
                    backgroundColor: theme.primaryColor,
                    color: theme.backgroundColor,
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  Panel
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 text-sm font-medium rounded-sm"
                  style={{
                    backgroundColor: theme.accentColor,
                    color: theme.backgroundColor,
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  Salir
                </button>
              </>
            )}
          </div>
        )}
      </nav>

      {showAdminLogin && <AdminLogin onSuccess={handleAdminSuccess} onClose={() => setShowAdminLogin(false)} />}
    </>
  )
}
