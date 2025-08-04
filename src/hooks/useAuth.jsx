"use client"

import { useState, useEffect } from "react"

export function useAuth() {
  const [user, setUser] = useState(null)

  // Timer for locked assessments
  useEffect(() => {
    const interval = setInterval(() => {
      if (user) {
        const now = Date.now()
        let needsUpdate = false
        const updatedUser = { ...user }

        // Check if any locked assessments should be unlocked and attempts reset
        Object.keys(user.lockedUntil).forEach((chapterId) => {
          if (user.lockedUntil[chapterId] <= now) {
            delete updatedUser.lockedUntil[chapterId]
            updatedUser.attempts[chapterId] = 0 // Reset attempts to 0
            needsUpdate = true
          }
        })

        if (needsUpdate) {
          setUser(updatedUser)
        }
      }
    }, 1000) // Update every second

    return () => clearInterval(interval)
  }, [user])

  const login = (email, password) => {
    // Mock login
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: email,
      mobile: "+1234567890",
      scores: {}, // Best scores only
      allScores: {}, // All attempt scores
      attempts: {},
      lockedUntil: {},
      completedChapters: [],
    }
    setUser(mockUser)
  }

  const logout = () => {
    setUser(null)
  }

  const updateUser = (updatedUser) => {
    setUser(updatedUser)
  }

  return { user, login, logout, updateUser }
}
