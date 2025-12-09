"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "./theme-provider"
import { AdminLogin } from "./admin-login"

export function Navbar() {
  const { theme } = useTheme()
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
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
      <nav
        className="sticky top-0 z-40 border-b"
        style={{ borderColor: `${theme.primaryColor}20`, backgroundColor: theme.backgroundColor }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-20">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
              style={{
                fontFamily: "var(--heading-font)",
                color: theme.primaryColor,
              }}
            >
              RILA
            </Link>

            <div className="flex items-center gap-8">
              <Link
                href="/about"
                className="text-sm transition-opacity hover:opacity-60"
                style={{ color: theme.textColor }}
              >
                Acerca de
              </Link>
              <Link
                href="/proyectos"
                className="text-sm transition-opacity hover:opacity-60"
                style={{ color: theme.textColor }}
              >
                Proyectos
              </Link>
              <Link
                href="/produccion"
                className="text-sm transition-opacity hover:opacity-60"
                style={{ color: theme.textColor }}
              >
                Producción
              </Link>
              <Link
                href="/actividades"
                className="text-sm transition-opacity hover:opacity-60"
                style={{ color: theme.textColor }}
              >
                Actividades
              </Link>

              <div
                className="border-l"
                style={{
                  borderColor: `${theme.primaryColor}30`,
                }}
              />

              {!isAdmin ? (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="px-5 py-2 text-sm font-medium transition-all hover:opacity-75 rounded-sm"
                  style={{
                    backgroundColor: theme.primaryColor,
                    color: theme.backgroundColor,
                  }}
                >
                  Admin
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/admin"
                    className="px-5 py-2 text-sm font-medium transition-all hover:opacity-75 rounded-sm"
                    style={{
                      backgroundColor: theme.primaryColor,
                      color: theme.backgroundColor,
                    }}
                  >
                    Panel
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-5 py-2 text-sm font-medium transition-all hover:opacity-75 rounded-sm"
                    style={{
                      backgroundColor: theme.accentColor,
                      color: theme.backgroundColor,
                    }}
                  >
                    Salir
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {showAdminLogin && <AdminLogin onSuccess={handleAdminSuccess} onClose={() => setShowAdminLogin(false)} />}
    </>
  )
}
