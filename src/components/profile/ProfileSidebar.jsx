"use client"

import { X } from "lucide-react"
import ProfileInfo from "./ProfileInfo"
import ScoresSection from "./ScoresSection"
import ProgressSection from "./ProgressSection"

export default function ProfileSidebar({ user, chapters, updateUser, onClose }) {
  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Profile & Scores</h2>
          <button onClick={onClose} className="hover:bg-gray-100 p-1 rounded-md transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <ProfileInfo user={user} updateUser={updateUser} />
        <ScoresSection user={user} chapters={chapters} />
        <ProgressSection user={user} chapters={chapters} />
      </div>
    </div>
  )
}
