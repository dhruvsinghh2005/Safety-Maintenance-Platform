import React from "react"

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-background-dark flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin shadow-[0_0_15px_rgba(6,182,212,0.3)]"></div>
          <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-b-blue-500/50 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }}></div>
        </div>
        <span className="text-sm text-cyan-400/80 font-mono tracking-widest uppercase animate-pulse">Loading...</span>
      </div>
    </div>
  )
}

export default LoadingSpinner
