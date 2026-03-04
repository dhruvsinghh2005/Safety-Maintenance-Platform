import { useApi } from "../hooks/useApi"
import { useThemeClasses } from "../hooks/useThemeClasses"
import { Settings, AlertTriangle, Wrench, Calendar, TrendingUp, TrendingDown, Activity } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import React from "react"

const Dashboard = () => {
  const { data: dashboardData, loading: dashboardLoading } = useApi("/api/analytics/dashboard")
  const { data: recentTickets } = useApi("/api/tickets?limit=5", {
    transform: (data) => data.tickets || [],
  })
  const { data: recentIncidents } = useApi("/api/incidents?limit=5", {
    transform: (data) => data.incidents || [],
  })
  const t = useThemeClasses()

  if (dashboardLoading) return <LoadingSpinner />

  const stats = [
    { name: "Total Machines", value: dashboardData?.machines?.total || 0, icon: Settings, color: "blue", change: "+2.1%", changeType: "increase", progress: 70 },
    { name: "Running", value: dashboardData?.machines?.running || 0, icon: Activity, color: "green", change: "+5.4%", changeType: "increase", progress: 95 },
    { name: "Down Machines", value: dashboardData?.machines?.down || 0, icon: AlertTriangle, color: "red", change: "-2.1%", changeType: "decrease", progress: 5 },
    { name: "Open Tickets", value: dashboardData?.tickets?.open || 0, icon: Wrench, color: "yellow", change: "98%", changeType: "increase", changeLabel: "SLA compliance", progress: 15 },
  ]

  const colorMap = {
    blue: { bg: t.isDark ? "bg-blue-500/10" : "bg-blue-50", text: "text-blue-500", border: t.isDark ? "border-blue-500/20" : "border-blue-200", shadow: t.isDark ? "shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "shadow-sm", glow: "bg-blue-500/10", bar: "bg-blue-500", hoverBorder: t.isDark ? "hover:border-blue-500/40" : "hover:border-blue-300", neonText: "neon-text" },
    green: { bg: t.isDark ? "bg-green-500/10" : "bg-green-50", text: "text-green-500", border: t.isDark ? "border-green-500/20" : "border-green-200", shadow: t.isDark ? "shadow-[0_0_15px_rgba(34,197,94,0.15)]" : "shadow-sm", glow: "bg-green-500/10", bar: t.isDark ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" : "bg-green-500", hoverBorder: t.isDark ? "hover:border-green-500/40" : "hover:border-green-300", neonText: "neon-text-green" },
    red: { bg: t.isDark ? "bg-red-500/10" : "bg-red-50", text: "text-red-500", border: t.isDark ? "border-red-500/20" : "border-red-200", shadow: t.isDark ? "shadow-[0_0_15px_rgba(239,68,68,0.15)]" : "shadow-sm", glow: "bg-red-500/10", bar: t.isDark ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-red-500", hoverBorder: t.isDark ? "hover:border-red-500/40" : "hover:border-red-300", neonText: "neon-text-red" },
    yellow: { bg: t.isDark ? "bg-yellow-500/10" : "bg-yellow-50", text: "text-yellow-500", border: t.isDark ? "border-yellow-500/20" : "border-yellow-200", shadow: t.isDark ? "shadow-[0_0_15px_rgba(234,179,8,0.15)]" : "shadow-sm", glow: "bg-yellow-500/10", bar: "bg-yellow-500", hoverBorder: t.isDark ? "hover:border-yellow-500/40" : "hover:border-yellow-300", neonText: "" },
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical": return "priority-critical"
      case "High": return "priority-high"
      case "Medium": return "priority-medium"
      default: return "priority-low"
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "Critical": return "priority-critical"
      case "High": return "priority-high"
      case "Medium": return "priority-medium"
      default: return "priority-low"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className={`text-3xl font-bold ${t.textPrimary} tracking-tight flex items-center gap-2 font-display`}>
            Dashboard Overview
            <span className="flex h-2 w-2">
              <span className={`animate-pulse inline-flex h-full w-full rounded-full ${t.isDark ? "bg-cyan-400" : "bg-blue-500"}`}></span>
            </span>
          </h1>
          <p className={`text-sm ${t.textSecondary} mt-1 font-light tracking-wide`}>
            Real-time monitoring of industrial assets and safety metrics.
          </p>
        </div>
        <div className="text-right hidden md:block">
          <span className={`text-xs ${t.textTertiary} font-mono`}>
            LAST UPDATED: <span className={t.accent}>{new Date().toLocaleTimeString()}</span>
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          const c = colorMap[stat.color]
          return (
            <div
              key={stat.name}
              className={`card-depth p-6 rounded-[20px] border ${t.borderColor} relative overflow-hidden group ${c.hoverBorder} transition-all duration-300`}
            >
              <div className={`absolute -right-6 -top-6 w-24 h-24 ${c.glow} rounded-full blur-2xl group-hover:opacity-100 opacity-50 transition-all`}></div>
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <p className={`text-sm font-medium ${t.textSecondary} uppercase tracking-wider`}>{stat.name}</p>
                  <h3 className={`text-4xl font-bold mt-2 font-display ${stat.color === "red" ? "text-red-500" : t.textPrimary} ${c.neonText}`}>
                    {stat.value}
                  </h3>
                </div>
                <div className={`p-3 ${c.bg} rounded-xl ${c.text} border ${c.border} ${c.shadow} group-hover:scale-110 transition-transform`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 relative z-10">
                <div className={`w-full ${t.isDark ? "bg-gray-700/50" : "bg-gray-200"} rounded-full h-1.5 overflow-hidden`}>
                  <div className={`${c.bar} h-1.5 rounded-full transition-all duration-1000`} style={{ width: `${stat.progress}%` }}></div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs relative z-10">
                <span className={`flex items-center font-bold ${stat.changeType === "increase" ? "text-green-500" : "text-red-500"}`}>
                  {stat.changeType === "increase" ? <TrendingUp className="h-3.5 w-3.5 mr-1" /> : <TrendingDown className="h-3.5 w-3.5 mr-1" />}
                  {stat.change}
                </span>
                <span className={t.textTertiary}>{stat.changeLabel || "vs last month"}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Machine Status + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card rounded-[20px] p-6 relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className={`text-xl font-semibold ${t.textPrimary} font-display tracking-wide`}>Machine Status Distribution</h3>
              <p className={`text-xs ${t.textTertiary}`}>Live feed from sensor array</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="relative h-48 w-48 flex items-center justify-center">
              <div className={`absolute inset-0 rounded-full ${t.isDark ? "bg-cyan-500/5" : "bg-blue-500/5"} blur-xl`}></div>
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke={t.isDark ? "rgba(100,116,139,0.2)" : "rgba(203,213,225,0.5)"} strokeWidth="6" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#22c55e" strokeWidth="6" strokeDasharray={`${((dashboardData?.machines?.running || 0) / Math.max(dashboardData?.machines?.total || 1, 1)) * 264} 264`} strokeLinecap="round" className={t.isDark ? "drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]" : ""} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-3xl font-bold ${t.textPrimary} font-display neon-text`}>
                  {dashboardData?.machines?.total ? Math.round((dashboardData.machines.running / dashboardData.machines.total) * 100) : 0}%
                </span>
                <span className={`text-[10px] ${t.accent} uppercase tracking-[0.2em] font-bold mt-1 animate-pulse`}>Operational</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-6 w-full md:w-auto">
              {[
                { label: "Running", value: dashboardData?.machines?.running || 0, color: "bg-green-500", glow: t.isDark ? "shadow-[0_0_10px_rgba(34,197,94,0.6)]" : "" },
                { label: "Down", value: dashboardData?.machines?.down || 0, color: "bg-red-500", glow: t.isDark ? "shadow-[0_0_10px_rgba(239,68,68,0.6)]" : "" },
                { label: "Maintenance", value: dashboardData?.machines?.maintenance || 0, color: "bg-yellow-500", glow: t.isDark ? "shadow-[0_0_10px_rgba(234,179,8,0.6)]" : "" },
                { label: "Idle", value: (dashboardData?.machines?.total || 0) - (dashboardData?.machines?.running || 0) - (dashboardData?.machines?.down || 0) - (dashboardData?.machines?.maintenance || 0), color: "bg-gray-500", glow: "" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-6 group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className={`w-2 h-8 rounded-full ${item.color} ${item.glow} group-hover:h-10 transition-all`}></span>
                    <span className={`text-sm ${t.textMuted} font-medium`}>{item.label}</span>
                  </div>
                  <span className={`text-lg font-bold ${t.textPrimary} font-display`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1 card rounded-[20px] p-6 relative flex flex-col justify-between">
          <h3 className={`text-xl font-semibold ${t.textPrimary} mb-6 font-display tracking-wide`}>Quick Actions</h3>
          <div className="space-y-4 flex-1">
            <button className="w-full flex items-center p-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white transition-all group shadow-lg shadow-blue-900/40 border border-blue-500/30 transform hover:-translate-y-1">
              <div className="p-2.5 bg-white/20 rounded-lg mr-4 group-hover:rotate-12 transition-transform backdrop-blur-sm">
                <Wrench className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-bold text-sm font-display tracking-wide">New Maintenance Ticket</div>
                <div className="text-xs text-blue-100/70 mt-0.5">Log a new repair request</div>
              </div>
            </button>
            <button className={`w-full flex items-center p-4 rounded-xl ${t.isDark ? "bg-surface-dark/50" : "bg-red-50"} border border-red-500/30 ${t.isDark ? "hover:bg-red-900/20" : "hover:bg-red-100"} ${t.textPrimary} transition-all group ${t.isDark ? "hover:shadow-[0_0_15px_rgba(239,68,68,0.15)]" : "hover:shadow-md"} transform hover:-translate-y-1`}>
              <div className="p-2.5 bg-red-500/20 text-red-500 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-bold text-sm font-display tracking-wide group-hover:text-red-500 transition-colors">Report Incident</div>
                <div className={`text-xs ${t.textSecondary} mt-0.5`}>Flag hazardous conditions</div>
              </div>
            </button>
            <button className={`w-full flex items-center p-4 rounded-xl ${t.isDark ? "bg-surface-dark/50 border-white/10 hover:bg-gray-800" : "bg-gray-50 border-gray-200 hover:bg-gray-100"} border ${t.textPrimary} transition-all group transform hover:-translate-y-1`}>
              <div className={`p-2.5 ${t.isDark ? "bg-gray-700/50 text-gray-300" : "bg-gray-200 text-gray-600"} rounded-lg mr-4 group-hover:scale-110 transition-transform`}>
                <Calendar className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-bold text-sm font-display tracking-wide">Schedule Maintenance</div>
                <div className={`text-xs ${t.textSecondary} mt-0.5`}>Plan upcoming downtime</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tickets */}
        <div className="card rounded-[20px] overflow-hidden">
          <div className={`px-6 py-5 border-b ${t.borderColor} flex justify-between items-center ${t.bgSubtle}`}>
            <h3 className={`text-lg font-semibold ${t.textPrimary} font-display tracking-wide flex items-center gap-2`}>
              <Wrench className={`h-4 w-4 ${t.textSecondary}`} />
              Recent Tickets
            </h3>
            <a className={`text-xs ${t.accent} font-medium uppercase tracking-wider`} href="/tickets">View All</a>
          </div>
          <div className={`divide-y ${t.isDark ? "divide-white/5" : "divide-gray-100"}`}>
            {recentTickets?.slice(0, 3).map((ticket) => (
              <div key={ticket._id} className={`p-4 ${t.bgHover} transition-colors flex items-start gap-4 group cursor-pointer`}>
                <div className="mt-1 relative">
                  <div className={`w-2.5 h-2.5 rounded-full ${ticket.priority === "Critical" || ticket.priority === "High"
                    ? `bg-red-500 ${t.isDark ? "shadow-[0_0_10px_rgba(239,68,68,0.8)]" : ""} animate-pulse`
                    : ticket.priority === "Medium" ? `bg-yellow-500 ${t.isDark ? "shadow-[0_0_8px_rgba(234,179,8,0.6)]" : ""}` : `bg-blue-500 ${t.isDark ? "shadow-[0_0_8px_rgba(59,130,246,0.6)]" : ""}`
                    }`}></div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className={`text-sm font-bold ${t.textMuted} group-hover:${t.textPrimary} transition-colors`}>{ticket.title}</h4>
                    <span className={`px-2 py-0.5 text-[10px] rounded uppercase font-bold tracking-wider ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <p className={`text-xs ${t.textTertiary} mt-1 font-mono`}>
                    {ticket.ticketNumber} • <span className={t.textSecondary}>{ticket.machine?.name}</span>
                  </p>
                </div>
              </div>
            ))}
            {(!recentTickets || recentTickets.length === 0) && (
              <div className={`p-6 text-center text-sm ${t.textTertiary} font-mono`}>No tickets yet</div>
            )}
          </div>
        </div>

        {/* Recent Incidents */}
        <div className="card rounded-[20px] overflow-hidden">
          <div className={`px-6 py-5 border-b ${t.borderColor} flex justify-between items-center ${t.bgSubtle}`}>
            <h3 className={`text-lg font-semibold ${t.textPrimary} font-display tracking-wide flex items-center gap-2`}>
              <AlertTriangle className={`h-4 w-4 ${t.textSecondary}`} />
              Recent Incidents
            </h3>
            <a className={`text-xs ${t.accent} font-medium uppercase tracking-wider`} href="/incidents">View All</a>
          </div>
          <div className={`divide-y ${t.isDark ? "divide-white/5" : "divide-gray-100"}`}>
            {recentIncidents?.slice(0, 3).map((incident) => (
              <div key={incident._id} className={`p-4 ${t.bgHover} transition-colors flex items-start gap-4 group`}>
                <div className="flex-shrink-0">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform ${incident.severity === "Critical" || incident.severity === "High"
                    ? `${t.isDark ? "bg-red-500/10 border-red-500/20" : "bg-red-50 border-red-200"} border text-red-500`
                    : incident.severity === "Medium" ? `${t.isDark ? "bg-yellow-500/10 border-yellow-500/20" : "bg-yellow-50 border-yellow-200"} border text-yellow-500`
                      : `${t.isDark ? "bg-green-500/10 border-green-500/20" : "bg-green-50 border-green-200"} border text-green-500`
                    }`}>
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className={`text-sm font-bold ${t.textMuted} transition-colors`}>{incident.title}</h4>
                    <span className={`px-2 py-0.5 text-[10px] rounded uppercase font-bold tracking-wider ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </span>
                  </div>
                  <p className={`text-xs ${t.textTertiary} mt-1`}>
                    {incident.type} • <span className={t.textSecondary}>{incident.location || incident.department}</span>
                  </p>
                </div>
              </div>
            ))}
            {(!recentIncidents || recentIncidents.length === 0) && (
              <div className={`p-6 text-center text-sm ${t.textTertiary} font-mono`}>No incidents yet</div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`mt-8 pt-6 border-t ${t.borderColor} text-center text-xs ${t.textTertiary} pb-4 font-mono`}>
        SYSTEM STATUS: <span className="text-green-500">OPTIMAL</span> • © 2024 INDUSTRIAL SAFETY PORTAL (IMSP)
      </footer>
    </div>
  )
}

export default Dashboard
