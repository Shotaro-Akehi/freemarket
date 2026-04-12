"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  nickname: string
  // 以下は管理用（第三者には非公開）
  name: string
  email: string
  department: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (nickname: string, name: string, email: string, department: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  hasAgreedTerms: boolean
  agreeTerms: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// Mock user database (will be replaced with real DB)
const mockUsers = [
  { id: "1", nickname: "たろう", name: "山田 太郎", email: "yamada@university.ac.jp", department: "工学部 情報工学科", password: "password123" },
  { id: "2", nickname: "はなこ", name: "田中 花子", email: "tanaka@university.ac.jp", department: "文学部 日本文学科", password: "password123" },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasAgreedTerms, setHasAgreedTerms] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("campusshare_user")
    const termsAgreed = localStorage.getItem("campusshare_terms_agreed")
    if (stored) {
      setUser(JSON.parse(stored))
    }
    if (termsAgreed === "true") {
      setHasAgreedTerms(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const found = mockUsers.find((u) => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...userData } = found
      setUser(userData)
      localStorage.setItem("campusshare_user", JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, error: "メールアドレスまたはパスワードが正しくありません" }
  }

  const register = async (nickname: string, name: string, email: string, department: string, password: string) => {
    const exists = mockUsers.find((u) => u.email === email)
    if (exists) {
      return { success: false, error: "このメールアドレスは既に登録されています" }
    }
    const newUser = { id: Date.now().toString(), nickname, name, email, department }
    setUser(newUser)
    localStorage.setItem("campusshare_user", JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    setHasAgreedTerms(false)
    localStorage.removeItem("campusshare_user")
    localStorage.removeItem("campusshare_terms_agreed")
  }

  const agreeTerms = () => {
    setHasAgreedTerms(true)
    localStorage.setItem("campusshare_terms_agreed", "true")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, hasAgreedTerms, agreeTerms }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
