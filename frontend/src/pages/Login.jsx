import React from "react"
import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import renukut from "../assets/renukut.jpg"
import hindalcoLogo from "../assets/hindalco-logo.png"
import { Eye, EyeOff } from "lucide-react"

const AnimatedSection = ({ show, children }) => {
  const ref = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (ref.current) {
      setHeight(show ? ref.current.scrollHeight : 0)
    }
  }, [show, children])

  return (
    <div
      className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
      style={{ maxHeight: height, opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(-8px)" }}
    >
      <div ref={ref}>{children}</div>
    </div>
  )
}

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "operator",
    department: "Rolling Mill",
    phone: "",
  })
  const [loading, setLoading] = useState(false)

  const { login, register, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true })
    }
  }, [user, navigate])

  const handleToggle = () => {
    setTransitioning(true)
    setIsLogin((prev) => !prev)
    setTimeout(() => setTransitioning(false), 500)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      let result
      if (isLogin) {
        result = await login(formData.email, formData.password)
      } else {
        result = await register(formData)
      }
      if (result.success) {
        // navigation handled by useEffect
      }
    } catch (error) {
      console.error("Authentication error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (user) {
    return (
      <div className="min-h-screen bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin shadow-[0_0_15px_rgba(6,182,212,0.3)] mx-auto"></div>
          <p className="mt-4 text-gray-400 font-mono text-sm">Redirecting to dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 relative"
      style={{ backgroundImage: `url(${renukut})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-sm"></div>

      {/* Grid background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grid-bg"></div>

      <div
        className="w-full relative z-10 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ maxWidth: isLogin ? "28rem" : "32rem" }}
      >
        {/* Login Card */}
        <div className={`glass-panel rounded-[24px] shadow-glass p-8 relative overflow-hidden transition-all duration-500 ${transitioning ? "scale-[0.98]" : "scale-100"}`}>
          {/* Glow accents — animate on toggle */}
          <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${isLogin ? "bg-cyan-500/10" : "bg-blue-500/15 scale-125"}`}></div>
          <div className={`absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${isLogin ? "bg-blue-500/10" : "bg-cyan-500/15 scale-125"}`}></div>

          {/* Logo */}
          <div className="flex flex-col items-center mb-6 relative z-10">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 shadow-glass transition-transform duration-500">
              <img src={hindalcoLogo} alt="Hindalco" className="h-14 w-14 object-contain" />
            </div>
            <h1 className="text-2xl font-bold text-white font-display tracking-wide">
              Industrial Maintenance
            </h1>
            <h2 className="text-lg font-display text-cyan-400 tracking-wide">
              & Safety Portal
            </h2>
            <div className="mt-2 h-5 relative overflow-hidden">
              <p
                className="text-sm text-gray-400 font-mono absolute inset-0 text-center transition-all duration-400"
                style={{
                  opacity: isLogin ? 1 : 0,
                  transform: isLogin ? "translateY(0)" : "translateY(-100%)",
                }}
              >
                Sign in to your account
              </p>
              <p
                className="text-sm text-gray-400 font-mono absolute inset-0 text-center transition-all duration-400"
                style={{
                  opacity: isLogin ? 0 : 1,
                  transform: isLogin ? "translateY(100%)" : "translateY(0)",
                }}
              >
                Create a new account
              </p>
            </div>
          </div>

          <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
            {/* Name + Phone row (signup only) */}
            <AnimatedSection show={!isLogin}>
              <div className="grid grid-cols-2 gap-4 pb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required={!isLogin}
                    className="input"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    tabIndex={isLogin ? -1 : 0}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="input"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    tabIndex={isLogin ? -1 : 0}
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Email + Password — side by side on signup, stacked on login */}
            <div className={`grid gap-4 transition-all duration-500 ${!isLogin ? "grid-cols-2" : "grid-cols-1"}`}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="input pr-10"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-500 hover:text-cyan-400 transition-colors" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-500 hover:text-cyan-400 transition-colors" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Role + Department row (signup only) */}
            <AnimatedSection show={!isLogin}>
              <div className="grid grid-cols-2 gap-4 pt-0">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Role
                  </label>
                  <select id="role" name="role" className="select" value={formData.role} onChange={handleChange} tabIndex={isLogin ? -1 : 0}>
                    <option value="operator">Operator</option>
                    <option value="maintenance_engineer">Maintenance Engineer</option>
                    <option value="safety_officer">Safety Officer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Department
                  </label>
                  <select
                    id="department"
                    name="department"
                    className="select"
                    value={formData.department}
                    onChange={handleChange}
                    tabIndex={isLogin ? -1 : 0}
                  >
                    <option value="Rolling Mill">Rolling Mill</option>
                    <option value="Smelting">Smelting</option>
                    <option value="Casting">Casting</option>
                    <option value="Quality Control">Quality Control</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
            </AnimatedSection>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 border-0 font-display text-lg tracking-wide disabled:opacity-50 transform hover:-translate-y-0.5 transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Please wait...
                  </span>
                ) : isLogin ? "Sign In" : "Sign Up"}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center relative z-10">
            <button
              type="button"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium group"
              onClick={handleToggle}
            >
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                {isLogin ? "Don't have an account? Sign up →" : "← Already have an account? Sign in"}
              </span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 text-center text-xs text-gray-600 font-mono">
          © 2024 INDUSTRIAL SAFETY PORTAL (IMSP)
        </div>
      </div>
    </div>
  )
}

export default Login
