"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, Search, LogOut, Settings } from "lucide-react"

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoggedIn } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn) {
    return null
  }

  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Digital Assets", href: "/dashboard/assets" },
    { name: "3-Person-Lock", href: "/wallet" },
    { name: "Heirs", href: "/heirs" },
    { name: "Charity Vault", href: "/charity" },
    { name: "Recovery", href: "/recover" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-card border-r border-border z-40 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="p-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">◎</span>
            </div>
            <span className="text-xl font-bold">LegacyLock</span>
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <button
                onClick={() => setSidebarOpen(false)}
                className="w-full text-left px-4 py-3 rounded-lg text-foreground/70 hover:text-foreground hover:bg-primary/10 transition-colors"
              >
                {item.name}
              </button>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border space-y-2">
          <Link href="/settings">
            <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-primary/10 transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </Link>
          <button
            onClick={() => {
              logout()
              router.push("/")
            }}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-red-500/70 hover:text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Top navbar */}
      <header className="fixed top-0 left-0 right-0 md:left-64 bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Search bar */}
          <div className="flex-1 mx-4 md:mx-0 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/50" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border text-foreground text-sm placeholder-foreground/50 focus:outline-none focus:border-primary/50"
              />
            </div>
          </div>

          {/* User info */}
          <div className="flex items-center gap-2 md:gap-4 ml-4">
            <span className="text-sm text-foreground/70 hidden sm:inline">{user?.email}</span>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="md:ml-64 pt-20">{children}</main>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
