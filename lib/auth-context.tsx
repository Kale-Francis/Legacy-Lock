"use client"

import React, { createContext, useContext, useState } from "react"

interface User {
  id: string
  email: string
  name: string
  plan: "personal" | "family" | "enterprise"
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signup: (email: string, password: string, name: string, plan: string) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoggedIn: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const signup = async (email: string, password: string, name: string, plan: string) => {
    setIsLoading(true)
    try {
      // Demo: Create mock user
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        plan: (plan as "personal" | "family" | "enterprise") || "personal",
        createdAt: new Date(),
      }
      setUser(mockUser)
      // Store in localStorage for demo persistence
      localStorage.setItem("legacylock_user", JSON.stringify(mockUser))
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Demo: Find existing user or create new one
      const stored = localStorage.getItem("legacylock_user")
      if (stored) {
        setUser(JSON.parse(stored))
      } else {
        const mockUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name: email.split("@")[0],
          plan: "personal",
          createdAt: new Date(),
        }
        setUser(mockUser)
        localStorage.setItem("legacylock_user", JSON.stringify(mockUser))
      }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("legacylock_user")
  }

  // Restore user on mount
  React.useEffect(() => {
    const stored = localStorage.getItem("legacylock_user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoading, signup, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
