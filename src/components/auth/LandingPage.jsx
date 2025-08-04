

import { useState } from "react"
import { Shield, GraduationCap, BookOpen, Trophy } from "lucide-react"
import LoginModal from "./LoginModal"
import SignupModal from "./SignupModal"

export default function LandingPage({ onLogin }) {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Professional background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-100/30 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-100/30 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-50/40 rounded-full filter blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-lg mr-3 flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Armeka</h1>
              <span className="ml-2 text-sm text-emerald-600">Learning Platform</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLogin(true)}
                className="bg-transparent hover:bg-gray-100 text-gray-700 border border-gray-300 px-4 py-2 rounded-md transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white border-0 px-4 py-2 rounded-md transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          onLogin={(email, password) => {
            onLogin(email, password)
            setShowLogin(false)
          }}
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={() => {
            setShowLogin(false)
            setShowSignup(true)
          }}
        />
      )}

      {/* Signup Modal */}
      {showSignup && (
        <SignupModal
          onSignup={(userData) => {
            // For now, just log them in after signup
            onLogin(userData.email, userData.password)
            setShowSignup(false)
          }}
          onClose={() => setShowSignup(false)}
          onSwitchToLogin={() => {
            setShowSignup(false)
            setShowLogin(true)
          }}
        />
      )}

      {/* Hero Section */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Hero Content */}
          <div className="mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-8">
              <GraduationCap className="h-4 w-4 mr-2" />
              Professional Learning Excellence
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-8 leading-tight">
              Advanced Learning
              <span className="block text-emerald-600">Management System</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Enhance your professional skills through our comprehensive assessment-driven learning platform with
              AI-powered assistance.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur-md rounded-xl p-8 border border-gray-200 hover:bg-white/90 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-gray-800 font-semibold mb-3 text-lg">Structured Learning</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Comprehensive chapters with progressive difficulty and assessment-based advancement
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-md rounded-xl p-8 border border-gray-200 hover:bg-white/90 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <Trophy className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-gray-800 font-semibold mb-3 text-lg">Performance Analytics</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Detailed scoring system with attempt tracking and progress monitoring
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-md rounded-xl p-8 border border-gray-200 hover:bg-white/90 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-gray-800 font-semibold mb-3 text-lg">AI Assistant</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Intelligent learning support with voice interaction and personalized guidance
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={() => setShowSignup(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white border-0 px-10 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center"
            >
              Get Started Free
              <Shield className="ml-2 h-5 w-5" />
            </button>

            <button
              onClick={() => setShowLogin(true)}
              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-10 py-4 text-lg font-semibold rounded-lg flex items-center shadow-md hover:shadow-lg transition-all duration-300"
            >
              Sign In
              <GraduationCap className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">2500+</div>
              <div className="text-gray-600 text-sm">Active Learners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">98%</div>
              <div className="text-gray-600 text-sm">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">24/7</div>
              <div className="text-gray-600 text-sm">AI Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">100+</div>
              <div className="text-gray-600 text-sm">Assessments</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
