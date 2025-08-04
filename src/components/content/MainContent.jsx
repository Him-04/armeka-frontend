"use client"

import { useState } from "react"
import ContentHeader from "./ContentHeader"
import ChapterContent from "./ChapterContent"
import Assessment from "./Assesment"
import EmptyState from "./EmptyState"

export default function MainContent({ user, chapters, selectedChapter, setSelectedChapter, updateUser }) {
  const [showAssessment, setShowAssessment] = useState(false)

  return (
    <div className="flex-1 flex flex-col">
      <ContentHeader
        user={user}
        chapters={chapters}
        selectedChapter={selectedChapter}
        setSelectedChapter={setSelectedChapter}
      />

      <div className="flex-1 overflow-hidden">
        {selectedChapter ? (
          showAssessment ? (
            <Assessment
              user={user}
              chapter={selectedChapter}
              updateUser={updateUser}
              onClose={() => setShowAssessment(false)}
              onExit={() => {
                setShowAssessment(false)
                setSelectedChapter(null)
              }}
            />
          ) : (
            <ChapterContent
              user={user}
              chapter={selectedChapter}
              updateUser={updateUser}
              onStartAssessment={() => setShowAssessment(true)}
            />
          )
        ) : (
          <EmptyState chapters={chapters} onSelectChapter={setSelectedChapter} />
        )}
      </div>
    </div>
  )
}
