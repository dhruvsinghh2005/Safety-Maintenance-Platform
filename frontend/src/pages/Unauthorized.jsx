import React from "react"
import { Link } from "react-router-dom"
import { ShieldAlert } from "lucide-react"

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-background-dark flex items-center justify-center px-4">
      <div className="absolute inset-0 opacity-10 pointer-events-none grid-bg"></div>
      <div className="text-center relative z-10">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <ShieldAlert className="h-12 w-12 text-red-500" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white font-display mb-2">Access Denied</h1>
        <p className="text-gray-400 mb-8 max-w-md">
          You don't have permission to access this page. Please contact your administrator.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default Unauthorized
