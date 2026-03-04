import React, { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useTheme } from "../contexts/ThemeContext"
import RoleBasedAccess from "./RoleBasedAccess"
import {
  Menu,
  X,
  Home,
  Settings,
  AlertTriangle,
  Wrench,
  Calendar,
  BarChart3,
  User,
  LogOut,
  Bell,
  Search,
  Sun,
  Moon,
} from "lucide-react"
import hindalcoLogo from "../assets/hindalco-logo.png"

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home, roles: ["admin", "maintenance_engineer", "safety_officer", "operator"] },
    { name: "Machines", href: "/machines", icon: Settings, roles: ["admin", "maintenance_engineer", "safety_officer", "operator"] },
    { name: "Tickets", href: "/tickets", icon: Wrench, roles: ["admin", "maintenance_engineer", "safety_officer", "operator"] },
    { name: "Incidents", href: "/incidents", icon: AlertTriangle, roles: ["admin", "maintenance_engineer", "safety_officer", "operator"] },
    { name: "Maintenance", href: "/maintenance", icon: Calendar, roles: ["admin", "maintenance_engineer"] },
    { name: "Analytics", href: "/analytics", icon: BarChart3, roles: ["admin", "safety_officer"] },
  ]

  const isActive = (href) => location.pathname === href
  const filteredNavigation = navigation.filter((item) => item.roles.includes(user?.role))

  const getInitials = (name) => {
    if (!name) return "U"
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  }

  // Theme-aware dynamic classes
  const sidebarText = isDark ? "text-gray-400" : "text-gray-500"
  const sidebarTextHover = isDark ? "hover:text-white" : "hover:text-gray-900"
  const sidebarHoverBg = isDark ? "hover:bg-white/5" : "hover:bg-black/5"
  const activeText = isDark ? "text-white" : "text-gray-900"
  const headerBg = isDark ? "" : "!bg-white/80"
  const mainBg = isDark ? "bg-[#0B1121]" : "bg-gray-50"
  const titleText = isDark ? "text-white" : "text-gray-900"
  const subtitleText = isDark ? "text-cyan-400" : "text-blue-600"
  const borderColor = isDark ? "border-white/5" : "border-gray-200"
  const avatarInnerBg = isDark ? "bg-[#0f172a]" : "bg-white"

  const NavLink = ({ item, onClick }) => {
    const Icon = item.icon
    const active = isActive(item.href)
    return (
      <Link
        to={item.href}
        className={`relative flex items-center gap-4 px-4 py-3 font-medium rounded-xl transition-all group overflow-hidden ${active ? activeText : `${sidebarText} ${sidebarTextHover} ${sidebarHoverBg}`}`}
        onClick={onClick}
      >
        {active && (
          <>
            <div className="absolute inset-0 active-nav-indicator opacity-20"></div>
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${isDark ? "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" : "bg-blue-500"}`}></div>
          </>
        )}
        <Icon className={`h-5 w-5 relative z-10 transition-transform duration-300 group-hover:scale-110 ${active ? (isDark ? "text-cyan-400" : "text-blue-600") : (isDark ? "group-hover:text-cyan-400" : "group-hover:text-blue-600")}`} />
        <span className="relative z-10 tracking-wide font-display text-lg">{item.name}</span>
      </Link>
    )
  }

  return (
    <div className="h-screen flex overflow-hidden" style={{ backgroundColor: "var(--bg-primary)" }}>
      {/* Mobile sidebar overlay */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-72 flex-col sidebar-glass">
          <div className={`absolute top-0 left-0 w-full h-24 ${isDark ? "bg-blue-600/10" : "bg-blue-600/5"} blur-[50px] pointer-events-none`}></div>
          <div className={`h-20 flex items-center justify-between px-6 border-b ${borderColor} relative`}>
            <div className="flex items-center gap-3 relative z-10">
              <img src={hindalcoLogo} alt="Hindalco" className="h-9 w-9 object-contain" />
              <div>
                <span className={`font-bold text-2xl tracking-wide font-display ${titleText}`}>IMSP</span>
                <span className={`text-[10px] block ${subtitleText} font-mono tracking-widest uppercase opacity-80`}>v2.4.0 Live</span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className={`${sidebarText} ${sidebarTextHover} p-1`}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2">
            {filteredNavigation.map((item) => (
              <NavLink key={item.name} item={item} onClick={() => setSidebarOpen(false)} />
            ))}
          </nav>
          <div className={`p-4 border-t ${borderColor}`}>
            <Link
              to="/profile"
              className={`flex items-center gap-4 px-4 py-3 ${sidebarText} ${sidebarTextHover} ${sidebarHoverBg} font-medium rounded-xl transition-all group`}
              onClick={() => setSidebarOpen(false)}
            >
              <Settings className="h-5 w-5 group-hover:rotate-90 transition-transform duration-500" />
              <span className="tracking-wide font-display text-lg">Settings</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="w-72 sidebar-glass flex-col h-full shrink-0 z-30 hidden lg:flex relative overflow-hidden transition-all duration-300">
        <div className={`absolute top-0 left-0 w-full h-24 ${isDark ? "bg-blue-600/10" : "bg-blue-600/5"} blur-[50px] pointer-events-none`}></div>
        <div className={`h-20 flex items-center px-8 border-b ${borderColor} relative`}>
          <div className="flex items-center gap-3 relative z-10">
            <img src={hindalcoLogo} alt="Hindalco" className="h-10 w-10 object-contain rounded-xl" />
            <div>
              <span className={`font-bold text-2xl tracking-wide font-display ${titleText}`}>IMSP</span>
              <span className={`text-[10px] block ${subtitleText} font-mono tracking-widest uppercase opacity-80`}>v2.4.0 Live</span>
            </div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2">
          {filteredNavigation.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}
        </nav>
        <div className={`p-4 border-t ${borderColor}`}>
          <Link
            to="/profile"
            className={`flex items-center gap-4 px-4 py-3 ${sidebarText} ${sidebarTextHover} ${sidebarHoverBg} font-medium rounded-xl transition-all group`}
          >
            <Settings className="h-5 w-5 group-hover:rotate-90 transition-transform duration-500" />
            <span className="tracking-wide font-display text-lg">Settings</span>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className={`flex-1 flex flex-col h-screen overflow-hidden relative ${mainBg} transition-colors duration-300`}>
        {/* Grid background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none grid-bg"></div>

        {/* Top Header */}
        <header className={`h-20 glass-panel ${headerBg} border-b-0 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-20 m-4 mb-0 rounded-[20px] transition-colors duration-300`}>
          <button className={`lg:hidden p-2 ${sidebarText} rounded-lg ${sidebarHoverBg}`} onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden lg:flex items-center flex-1 max-w-md ml-2">
            <div className="relative w-full group">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className={`h-4 w-4 ${isDark ? "text-gray-500 group-focus-within:text-cyan-400" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
              </span>
              <input
                className="input pl-12"
                placeholder="Search systems..."
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 ${isDark
                ? "bg-white/5 text-yellow-400 hover:bg-white/10 hover:text-yellow-300 border border-white/10"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 border border-gray-200"
                }`}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              <div className="relative w-5 h-5">
                <Sun className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`} />
                <Moon className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`} />
              </div>
            </button>

            {/* System Live badge */}
            <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full ${isDark ? "bg-green-500/10 border border-green-500/20" : "bg-green-50 border border-green-200"}`}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-green-400" : "text-green-600"}`}>System Live</span>
            </div>

            {/* Notifications */}
            <RoleBasedAccess allowedRoles={["admin", "safety_officer"]}>
              <button className={`p-2 relative ${sidebarText} ${sidebarTextHover} ${sidebarHoverBg} rounded-full transition-colors`}>
                <Bell className="h-5 w-5" />
                <span className={`absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-red-500 rounded-full border-2 ${isDark ? "border-[#0f172a]" : "border-white"} shadow-[0_0_8px_rgba(239,68,68,0.6)]`}></span>
              </button>
            </RoleBasedAccess>

            {/* User info */}
            <div className={`flex items-center gap-3 pl-4 lg:pl-6 border-l ${borderColor}`}>
              <div className="text-right hidden sm:block">
                <div className={`text-sm font-bold font-display tracking-wide ${titleText}`}>{user?.name}</div>
                <div className={`text-xs capitalize ${subtitleText} opacity-80`}>{user?.role?.replace("_", " ")}</div>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/profile" className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 p-[2px] shadow-lg shadow-cyan-500/20">
                  <div className={`h-full w-full rounded-full ${avatarInnerBg} flex items-center justify-center font-bold text-xs ${isDark ? "text-white" : "text-gray-700"}`}>
                    {getInitials(user?.name)}
                  </div>
                </Link>
                <button onClick={handleLogout} className={`${sidebarText} hover:text-red-400 p-1.5 rounded-lg ${sidebarHoverBg} transition-colors`}>
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 z-10 scroll-smooth">
          <div className="max-w-[1600px] mx-auto pb-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Layout
