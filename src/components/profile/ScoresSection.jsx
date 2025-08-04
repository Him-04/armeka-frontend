import { Trophy, CheckCircle } from "lucide-react"
import { formatTimeRemaining } from "../../utils/helpers"

export default function ScoresSection({ user, chapters }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="p-4 border-b border-gray-200">
        <h3 className="flex items-center gap-2 text-base font-semibold">
          <Trophy className="h-5 w-5 text-yellow-500" />
          Assessment Scores
        </h3>
      </div>
      <div className="p-4">
        <div className="space-y-4">
          {chapters.map((chapter, index) => {
            const score = user.scores[chapter.id]
            const attempts = user.attempts[chapter.id] || 0
            const isCompleted = user.completedChapters.includes(chapter.id)
            const lockTime = user.lockedUntil[chapter.id] || 0
            const isTemporarilyLocked = Date.now() < lockTime
            const timeRemaining = formatTimeRemaining(lockTime)

            return (
              <div key={chapter.id} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-800 flex items-center gap-2">
                      {isCompleted && <CheckCircle className="h-3 w-3 text-emerald-500" />}
                      Chapter {index + 1}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">{chapter.title}</p>
                  </div>
                  <div className="text-right">
                    {score !== undefined ? (
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          score >= chapter.benchmark ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {score}%
                      </span>
                    ) : (
                      <span className="text-xs border border-gray-300 px-2 py-1 rounded">Not taken</span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                  <span>Attempts: {attempts}/3</span>
                  <span>Target: {chapter.benchmark}%</span>
                </div>
                {isTemporarilyLocked && timeRemaining && (
                  <div className="flex items-center gap-1 text-xs text-red-600 mb-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-mono">Unlock in: {timeRemaining}</span>
                  </div>
                )}
                {score !== undefined && (
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                    <div
                      className="bg-emerald-600 h-1 rounded-full transition-all duration-300"
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
