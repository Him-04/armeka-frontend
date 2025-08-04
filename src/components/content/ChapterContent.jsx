"use client"

import { BookOpen, CheckCircle, Trophy } from "lucide-react"
import { formatTimeRemaining } from "../../utils/helpers"

export default function ChapterContent({ user, chapter, onStartAssessment }) {
  const currentScore = user.scores[chapter.id]
  const hasPassed = currentScore !== undefined && currentScore >= chapter.benchmark
  const attempts = user.attempts[chapter.id] || 0
  const lockTime = user.lockedUntil[chapter.id] || 0
  const isTemporarilyLocked = Date.now() < lockTime
  const timeRemaining = formatTimeRemaining(lockTime)

  const handleStartAssessment = () => {
    if (!chapter.unlocked || hasPassed || isTemporarilyLocked || attempts >= 3) {
      return
    }
    onStartAssessment()
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6">
        {/* Chapter Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{chapter.title}</h1>
                  <p className="text-emerald-100 text-lg mt-1">{chapter.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-emerald-100">
                <span>📊 Benchmark: {chapter.benchmark}%</span>
                <span>❓ {chapter.questions.length} Questions</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {hasPassed ? (
                <span className="bg-emerald-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Completed
                </span>
              ) : (
                <span className="text-white border border-white/30 px-2 py-1 rounded text-xs">In Progress</span>
              )}
              {currentScore !== undefined && (
                <span className="bg-white text-gray-800 px-2 py-1 rounded text-xs">Score: {currentScore}%</span>
              )}
            </div>
          </div>
        </div>

        {/* Chapter Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Chapter Content</h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">{chapter.content}</p>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800">Key Concepts</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  {chapter.keyConcepts.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <h3 className="text-xl font-semibold text-gray-800">Learning Objectives</h3>
                <p>By the end of this chapter, you will be able to:</p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  {chapter.learningObjectives.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ol>

                <div className="bg-emerald-50 border-l-4 border-emerald-400 p-4 rounded-r-lg">
                  <h4 className="font-semibold text-emerald-800 mb-2">💡 Pro Tip</h4>
                  <ul className="list-disc list-inside text-emerald-700 space-y-1">
                    {chapter.proTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">Detailed Explanation</h3>
                  {chapter.explanation.map((paragraph, index) => (
                    <p key={index} className="text-gray-600">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-6 -mx-6">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex flex-col gap-2">
              <div className="text-sm text-gray-600">Attempts: {attempts}/3</div>
              {isTemporarilyLocked && timeRemaining && (
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-600 font-mono">Unlock in: {timeRemaining}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleStartAssessment}
              disabled={!chapter.unlocked || hasPassed || isTemporarilyLocked || attempts >= 3}
              className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Trophy className="h-4 w-4" />
              {hasPassed
                ? "Assessment Completed"
                : isTemporarilyLocked || attempts >= 3
                ? "Assessment Locked"
                : "Take Assessment"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
