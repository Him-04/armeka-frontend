

import { Shield } from "lucide-react"

export default function SignupModal({ onSignup, onClose, onSwitchToLogin }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md bg-white shadow-2xl border border-gray-200 rounded-lg">
        <div className="text-center pb-6 p-6">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl text-gray-800 font-semibold">Create Account</h2>
          <p className="text-gray-600 mt-2">Join our learning platform and start your journey</p>
        </div>
        <div className="px-6 pb-6">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)
              onSignup({
                name: formData.get("name"),
                email: formData.get("email"),
                mobile: formData.get("mobile"),
                password: formData.get("password"),
              })
            }}
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="text-gray-700 font-medium block mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-gray-700 font-medium block mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  placeholder="Enter your email address"
                />
              </div>
              <div>
                <label htmlFor="mobile" className="text-gray-700 font-medium block mb-1">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  required
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  placeholder="Enter your mobile number"
                />
              </div>
              <div>
                <label htmlFor="password" className="text-gray-700 font-medium block mb-1">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  placeholder="Create a strong password"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white border-0 py-2 px-4 rounded-md transition-colors"
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-gray-300 text-gray-600 hover:bg-gray-50 bg-transparent py-2 px-4 rounded-md transition-colors"
                >
                  Cancel
                </button>
              </div>
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-emerald-600 hover:text-emerald-700 text-sm underline"
                >
                  Already have an account? Sign In
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
