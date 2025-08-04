// Dashboard.jsx
"use client"

import { useState } from "react"
import { useAuth } from "../hooks/useAuth"
import Header from "./layout/Header"
import ChatSidebar from "./chat/ChatSidebar"
import MainContent from "./content/MainContent"
import ProfileSidebar from "./profile/ProfileSidebar"

export default function Dashboard({ user: initialUser, onLogout, chapters }) {
  const { updateUser: updateUserInDB } = useAuth()
  const [user, setUser] = useState(initialUser)
  const [selectedChapter, setSelectedChapter] = useState(null)
  const [showProfile, setShowProfile] = useState(false)

  const updateUser = (updatedUser) => {
    setUser(updatedUser)
    updateUserInDB(updatedUser)
  }

  // ✅ Unlock chapters dynamically based on scores
  const unlockedChapters = chapters.map((chapter, index) => {
    const prevChapter = chapters[index - 1]
    const prevPassed =
      index === 0 ||
      (prevChapter && user.scores[prevChapter.id] >= prevChapter.benchmark)

    return {
      ...chapter,
      unlocked: prevPassed,
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} showProfile={showProfile} setShowProfile={setShowProfile} />

      <div className="flex h-[calc(100vh-4rem)]">
        <ChatSidebar user={user} />

        <MainContent
          user={user}
          chapters={unlockedChapters}
          selectedChapter={selectedChapter}
          setSelectedChapter={setSelectedChapter}
          updateUser={updateUser}
        />

        {showProfile && (
          <ProfileSidebar
            user={user}
            chapters={chapters}
            updateUser={updateUser}
            onClose={() => setShowProfile(false)}
          />
        )}
      </div>
    </div>
  )
}
