"use client"

import { CheckCircle, Lock } from "lucide-react"

export default function ContentHeader({ user, chapters, selectedChapter, setSelectedChapter }) {
  const passedChapters = chapters.filter((chapter) => {
    const score = user.scores[chapter.id]
    return score !== undefined && score >= chapter.benchmark
  }).length

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Learning Content</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs border border-gray-300 px-2 py-1 rounded text-gray-600">
            {passedChapters} / {chapters.length} Passed
          </span>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div
              className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(passedChapters / chapters.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Chapter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {chapters.map((chapter, index) => {
          const currentScore = user.scores[chapter.id]
          const hasPassed = currentScore !== undefined && currentScore >= chapter.benchmark
          const isLocked = !chapter.unlocked

          return (
            <button
              key={chapter.id}
              className={`flex-shrink-0 px-3 py-2 rounded-md text-sm border transition-colors ${
                selectedChapter?.id === chapter.id
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white border-gray-300 hover:bg-gray-50 text-gray-700"
              } ${isLocked ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={() => !isLocked && setSelectedChapter(chapter)}
              disabled={isLocked}
            >
              <div className="flex items-center gap-2">
                {hasPassed && <CheckCircle className="h-3 w-3 text-emerald-500" />}
                {isLocked && <Lock className="h-3 w-3" />}
                <span>Ch {index + 1}</span>
                {currentScore !== undefined && (
                  <span
                    className={`text-xs px-1 py-0 rounded ${
                      hasPassed ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {currentScore}%
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
