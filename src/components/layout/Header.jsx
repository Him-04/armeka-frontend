"use client"

import { LogOut, Shield } from "lucide-react"

export default function Header({ user, onLogout, showProfile, setShowProfile }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-lg mr-3 flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-emerald-600">Armeka</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="flex items-center gap-2 hover:bg-emerald-50 px-3 py-2 rounded-md transition-colors"
              onClick={() => setShowProfile(!showProfile)}
            >
              <div className="h-8 w-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-medium">
                {user.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-sm font-medium text-gray-800">{user.name}</div>
                <div className="text-xs text-gray-500">View Profile</div>
              </div>
            </button>
            <button
              onClick={onLogout}
              className="border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-colors text-gray-700"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
