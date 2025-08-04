"use client"

import { useState, useCallback } from "react"
import { mockChapters } from "../data/chapters"

export function useChapters(user) {
  const [chapters, setChapters] = useState(mockChapters)

  const updateChapters = useCallback(() => {
    if (user) {
      const updatedChapters = mockChapters.map((chapter, index) => {
        if (index === 0) {
          return { ...chapter, unlocked: true }
        }

        const previousChapter = mockChapters[index - 1]
        const previousScore = user.scores[previousChapter.id]
        const hasPassed = previousScore !== undefined && previousScore >= previousChapter.benchmark

        return { ...chapter, unlocked: hasPassed }
      })
      setChapters(updatedChapters)
    }
  }, [user])

  return { chapters, updateChapters }
}
