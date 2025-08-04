"use client"

import { useState, useEffect } from "react"
import { X, ChevronLeft, ChevronRight, Trophy } from "lucide-react"
import { shuffleArray } from "../../utils/helpers"

export default function Assessment({ user, chapter, updateUser, onClose, onExit }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState([])
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [shuffledQuestions, setShuffledQuestions] = useState([])

  useEffect(() => {
    // Shuffle questions when assessment starts
    const shuffled = shuffleArray(chapter.questions)
    setShuffledQuestions(shuffled)
  }, [chapter.questions])

  const submitAssessment = () => {
    const questions = shuffledQuestions
    let correct = 0

    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++
      }
    })

    const score = Math.round((correct / questions.length) * 100)
    const passed = score >= chapter.benchmark

    // Store all scores for this chapter, not just the latest
    const chapterScores = user.allScores?.[chapter.id] || []
    const updatedChapterScores = [...chapterScores, score]

    // Get the best score from all attempts
    const bestScore = Math.max(...updatedChapterScores)

    // Update user data
    const updatedUser = {
      ...user,
      scores: { ...user.scores, [chapter.id]: bestScore }, // Store best score
      allScores: { ...user.allScores, [chapter.id]: updatedChapterScores }, // Store all scores
      attempts: { ...user.attempts, [chapter.id]: (user.attempts[chapter.id] || 0) + 1 },
    }

    if (bestScore >= chapter.benchmark) {
      updatedUser.completedChapters = [...user.completedChapters, chapter.id]
    } else {
      const attempts = updatedUser.attempts[chapter.id]
      if (attempts >= 3) {
        updatedUser.lockedUntil = {
          ...user.lockedUntil,
          [chapter.id]: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
        }
      }
    }

    updateUser(updatedUser)
    setAssessmentComplete(true)
  }

  if (assessmentComplete) {
    return (
      <div className="h-full overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-center space-y-6 py-8 px-6">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">Assessment Complete!</h3>
              <p className="text-xl text-gray-600">Your Best Score: {user.scores[chapter.id]}%</p>
            </div>
            <div>
              {user.scores[chapter.id] >= chapter.benchmark ? (
                <span className="text-lg px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full">
                  🎉 Passed! Excellent Work!
                </span>
              ) : (
                <span className="text-lg px-6 py-2 bg-red-500 text-white rounded-full">
                  📚 Keep Learning! Try Again
                </span>
              )}
            </div>
            <button
              onClick={onExit}
              className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white px-6 py-3 rounded-md transition-all"
            >
              Back to Chapters
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Assessment: {chapter.title}</h2>
              <p className="text-lg mt-2 text-gray-600">
                Question {currentQuestion + 1} of {shuffledQuestions.length}
              </p>
            </div>
            <button
              onClick={onClose}
              className="border border-gray-300 hover:bg-gray-50 px-3 py-2 rounded-md flex items-center gap-2 transition-colors text-gray-700"
            >
              <X className="h-4 w-4" />
              Exit Assessment
            </button>
          </div>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / shuffledQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                {shuffledQuestions[currentQuestion]?.question}
              </h3>
              <div className="grid gap-3">
                {shuffledQuestions[currentQuestion]?.options.map((option, index) => (
                  <button
                    key={index}
                    className={`justify-start text-left h-auto p-4 text-wrap border rounded-md transition-colors ${
                      selectedAnswers[currentQuestion] === index
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white border-gray-300 hover:bg-gray-50 text-gray-700"
                    }`}
                    onClick={() => {
                      const newAnswers = [...selectedAnswers]
                      newAnswers[currentQuestion] = index
                      setSelectedAnswers(newAnswers)
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          selectedAnswers[currentQuestion] === index ? "bg-white border-white" : "border-gray-300"
                        }`}
                      />
                      <span>{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              {currentQuestion === shuffledQuestions.length - 1 ? (
                <button
                  onClick={submitAssessment}
                  disabled={selectedAnswers.length !== shuffledQuestions.length}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Submit Assessment
                  <Trophy className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                  disabled={selectedAnswers[currentQuestion] === undefined}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
