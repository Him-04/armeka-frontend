"use client"

import { useState } from "react"
import { Edit, Save, X } from "lucide-react"

export default function ProfileInfo({ user, updateUser }) {
  const [editingProfile, setEditingProfile] = useState(false)
  const [editedUser, setEditedUser] = useState({})

  const saveProfile = () => {
    if (user && editedUser) {
      updateUser({ ...user, ...editedUser })
      setEditingProfile(false)
      setEditedUser({})
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between text-base font-semibold">
          Profile Information
          <button
            onClick={() => {
              if (editingProfile) {
                saveProfile()
              } else {
                setEditingProfile(true)
                setEditedUser({ name: user.name, email: user.email, mobile: user.mobile })
              }
            }}
            className="hover:bg-gray-100 p-1 rounded-md transition-colors"
          >
            {editingProfile ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="text-center mb-4">
          <div className="h-16 w-16 mx-auto mb-2 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl font-medium">
            {user.name.charAt(0)}
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Name</label>
          {editingProfile ? (
            <input
              value={editedUser.name || ""}
              onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
            />
          ) : (
            <p className="text-sm font-medium text-gray-800 mt-1">{user.name}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Email</label>
          {editingProfile ? (
            <input
              value={editedUser.email || ""}
              onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
            />
          ) : (
            <p className="text-sm font-medium text-gray-800 mt-1">{user.email}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Mobile</label>
          {editingProfile ? (
            <input
              value={editedUser.mobile || ""}
              onChange={(e) => setEditedUser({ ...editedUser, mobile: e.target.value })}
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
            />
          ) : (
            <p className="text-sm font-medium text-gray-800 mt-1">{user.mobile}</p>
          )}
        </div>
        {editingProfile && (
          <button
            onClick={() => {
              setEditingProfile(false)
              setEditedUser({})
            }}
            className="w-full border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}
