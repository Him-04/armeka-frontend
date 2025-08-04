export default function ProgressSection({ user, chapters }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-base font-semibold">Learning Progress</h3>
      </div>
      <div className="p-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Chapters Completed</span>
              <span>
                {user.completedChapters.length}/{chapters.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(user.completedChapters.length / chapters.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-lg font-bold text-emerald-600">
                {Object.values(user.scores).filter((score) => score >= 70).length}
              </div>
              <div className="text-xs text-emerald-600">Passed</div>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-lg font-bold text-teal-600">
                {Object.values(user.scores).length > 0
                  ? Math.round(
                      Object.values(user.scores).reduce((a, b) => a + b, 0) / Object.values(user.scores).length,
                    )
                  : 0}
                %
              </div>
              <div className="text-xs text-teal-600">Avg Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
