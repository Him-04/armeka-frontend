"use client"

import { BookOpen } from "lucide-react"

export default function EmptyState({ chapters, onSelectChapter }) {
  return (
    <div className="flex items-center justify-center h-full bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <BookOpen className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Select a Chapter to Begin</h3>
        <p className="text-gray-600 mb-6">
          Choose a chapter from the tabs above to start your learning journey. Complete chapters in order to unlock new
          content.
        </p>
        <button
          onClick={() => onSelectChapter(chapters.find((c) => c.unlocked) || chapters[0])}
          className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white px-6 py-3 rounded-md transition-all"
        >
          Start with Chapter 1
        </button>
      </div>
    </div>
  )
}
