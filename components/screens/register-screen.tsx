"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock, Eye, EyeOff, User, Building2, AtSign } from "lucide-react"
import { useI18n } from "@/lib/i18n"

interface RegisterScreenProps {
  onRegister: (nickname: string, name: string, email: string, department: string, password: string) => Promise<{ success: boolean; error?: string }>
  onSwitchToLogin: () => void
}

export function RegisterScreen({ onRegister, onSwitchToLogin }: RegisterScreenProps) {
  const { t } = useI18n()
  const [nickname, setNickname] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [department, setDepartment] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (password !== confirmPassword) { setError(t("register.error.passwordMismatch")); return }
    if (password.length < 8) { setError(t("register.error.passwordLength")); return }
    setIsSubmitting(true)
    const result = await onRegister(nickname, name, email, department, password)
    if (!result.success) { setError(result.error || t("register.error.generic")) }
    setIsSubmitting(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-foreground">{t("register.title")}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{t("register.subtitle")}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="nickname" className="mb-2 block text-sm font-medium">
                {t("register.nickname")}
                <span className="ml-2 text-xs text-muted-foreground">{t("register.nickname.note")}</span>
              </Label>
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="nickname" type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder={t("register.nickname.placeholder")} className="h-12 rounded-xl pl-10" required />
              </div>
            </div>
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center">
                <span className="bg-background px-3 text-xs text-muted-foreground">{t("register.privateSection")}</span>
              </div>
            </div>
            <div>
              <Label htmlFor="name" className="mb-2 block text-sm font-medium">{t("register.name")}</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("register.name.placeholder")} className="h-12 rounded-xl pl-10" required />
              </div>
            </div>
            <div>
              <Label htmlFor="reg-email" className="mb-2 block text-sm font-medium">{t("register.email")}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("login.email.placeholder")} className="h-12 rounded-xl pl-10" required />
              </div>
            </div>
            <div>
              <Label htmlFor="department" className="mb-2 block text-sm font-medium">{t("register.department")}</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="department" type="text" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder={t("register.department.placeholder")} className="h-12 rounded-xl pl-10" required />
              </div>
            </div>
            <div>
              <Label htmlFor="reg-password" className="mb-2 block text-sm font-medium">{t("register.password")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="reg-password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("register.password.placeholder")} className="h-12 rounded-xl pl-10 pr-10" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor="confirm-password" className="mb-2 block text-sm font-medium">{t("register.confirmPassword")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="confirm-password" type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder={t("register.confirmPassword.placeholder")} className="h-12 rounded-xl pl-10" required />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={isSubmitting} className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20">
              {isSubmitting ? t("register.submitting") : t("register.submit")}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <button type="button" onClick={onSwitchToLogin} className="text-sm text-primary hover:underline">{t("register.hasAccount")}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
