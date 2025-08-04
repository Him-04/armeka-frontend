"use client"

import { useEffect } from "react"
import { useAuth } from "./hooks/useAuth"
import { useChapters } from "./hooks/useChapters"
import LandingPage from "./components/auth/LandingPage"
import Dashboard from "./components/Dashboard"

export default function App() {
  const { user, login, logout } = useAuth()
  const { chapters, updateChapters } = useChapters(user)

  useEffect(() => {
    updateChapters()
  }, [user, updateChapters])

  if (!user) {
    return <LandingPage onLogin={login} />
  }

  return <Dashboard user={user} onLogout={logout} chapters={chapters} />
}
