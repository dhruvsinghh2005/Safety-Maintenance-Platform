import { useApi } from "../hooks/useApi"
import React from "react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
} from "recharts"
import { TrendingUp, TrendingDown, Activity, AlertTriangle, Clock, CheckCircle } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"

const Analytics = () => {
  const { data: dashboardData, loading: dashboardLoading } = useApi("/api/analytics/dashboard")
  const { data: machineStatusData } = useApi("/api/analytics/machines/status-distribution")
  const { data: departmentData } = useApi("/api/analytics/machines/department-distribution")
  const { data: ticketTrends } = useApi("/api/analytics/tickets/trends")
  const { data: mttrData } = useApi("/api/analytics/tickets/mttr")
  const { data: incidentTrends } = useApi("/api/analytics/incidents/type-trends")
  const { data: monthlyIncidents } = useApi("/api/analytics/incidents/monthly-trends")
  const { data: maintenanceCompletion } = useApi("/api/analytics/maintenance/completion-rate")

  if (dashboardLoading) return <LoadingSpinner />

  const COLORS = ["#3B82F6", "#22C55E", "#EAB308", "#EF4444", "#8B5CF6", "#F97316"]

  const darkTooltipStyle = {
    contentStyle: {
      backgroundColor: "rgba(15, 23, 42, 0.95)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "12px",
      color: "#e2e8f0",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    },
    itemStyle: { color: "#cbd5e1" },
    labelStyle: { color: "#fff" },
  }

  const formatTicketTrends = (data) => {
    return data?.map((item) => ({
      month: `${item._id.year}-${String(item._id.month).padStart(2, "0")}`,
      tickets: item.count,
    })) || []
  }

  const formatMonthlyIncidents = (data) => {
    return data?.map((item) => ({
      month: `${item._id.year}-${String(item._id.month).padStart(2, "0")}`,
      incidents: item.count,
    })) || []
  }

  const kpiCards = [
    {
      title: "Machine Uptime",
      value: dashboardData?.machines?.running && dashboardData?.machines?.total
        ? `${Math.round((dashboardData.machines.running / dashboardData.machines.total) * 100)}%`
        : "0%",
      change: "+2.1%", changeType: "increase", icon: Activity, color: "green",
    },
    {
      title: "Mean Time to Repair",
      value: mttrData?.mttr ? `${mttrData.mttr}h` : "0h",
      change: "-0.5h", changeType: "decrease", icon: Clock, color: "blue",
    },
    {
      title: "Open Incidents",
      value: dashboardData?.incidents?.open || 0,
      change: "+3", changeType: "increase", icon: AlertTriangle, color: "red",
    },
    {
      title: "Maintenance Completion",
      value: maintenanceCompletion?.completionRate ? `${maintenanceCompletion.completionRate}%` : "0%",
      change: "+5.2%", changeType: "increase", icon: CheckCircle, color: "green",
    },
  ]

  const colorStyles = {
    green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20", hoverBorder: "hover:border-green-500/40" },
    blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", hoverBorder: "hover:border-blue-500/40" },
    red: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", hoverBorder: "hover:border-red-500/40" },
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white font-display tracking-tight">Analytics Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1 font-light">Monitor performance metrics and trends</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon
          const c = colorStyles[kpi.color] || colorStyles.blue
          return (
            <div key={kpi.title} className={`card p-6 group ${c.hoverBorder} transition-all duration-300`}>
              <div className="flex items-center">
                <div className={`p-3 rounded-xl ${c.bg} ${c.text} ${c.border}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">{kpi.title}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-bold text-white font-display">{kpi.value}</p>
                    <div className="ml-2 flex items-center text-sm">
                      {kpi.changeType === "increase" ? (
                        <TrendingUp className="h-4 w-4 text-green-400" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-400" />
                      )}
                      <span className={`ml-1 ${kpi.changeType === "increase" ? "text-green-400" : "text-red-400"}`}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Machine Status Distribution */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-white mb-4 font-display">Machine Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={machineStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ _id, count }) => `${_id}: ${count}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {machineStatusData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...darkTooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-white mb-4 font-display">Machines by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="_id" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip {...darkTooltipStyle} />
              <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ticket Trends */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-white mb-4 font-display">Ticket Trends (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={formatTicketTrends(ticketTrends)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip {...darkTooltipStyle} />
              <Legend wrapperStyle={{ color: "#94a3b8" }} />
              <Line type="monotone" dataKey="tickets" stroke="#06b6d4" strokeWidth={2} dot={{ fill: "#06b6d4", strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Incident Types */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-white mb-4 font-display">Incidents by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incidentTrends} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" stroke="#64748b" fontSize={12} />
              <YAxis dataKey="_id" type="category" width={100} stroke="#64748b" fontSize={12} />
              <Tooltip {...darkTooltipStyle} />
              <Bar dataKey="count" fill="#EF4444" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Incidents Trend */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-white mb-4 font-display">Monthly Incident Trends</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={formatMonthlyIncidents(monthlyIncidents)}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip {...darkTooltipStyle} />
            <Legend wrapperStyle={{ color: "#94a3b8" }} />
            <Line type="monotone" dataKey="incidents" stroke="#EF4444" strokeWidth={2} dot={{ fill: "#EF4444", strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h4 className="text-sm font-medium text-white mb-3 font-display">MTTR Details</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Average Repair Time:</span>
              <span className="text-sm font-medium text-cyan-400">{mttrData?.mttr || 0}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Resolved Tickets:</span>
              <span className="text-sm font-medium text-gray-300">{mttrData?.totalResolvedTickets || 0}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h4 className="text-sm font-medium text-white mb-3 font-display">Maintenance Performance</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Completion Rate:</span>
              <span className="text-sm font-medium text-green-400">{maintenanceCompletion?.completionRate || 0}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Completed Tasks:</span>
              <span className="text-sm font-medium text-gray-300">{maintenanceCompletion?.completed || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Total Tasks:</span>
              <span className="text-sm font-medium text-gray-300">{maintenanceCompletion?.total || 0}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h4 className="text-sm font-medium text-white mb-3 font-display">Safety Overview</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Open Incidents:</span>
              <span className="text-sm font-medium text-red-400">{dashboardData?.incidents?.open || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Critical Incidents:</span>
              <span className="text-sm font-medium text-red-400">{dashboardData?.incidents?.critical || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
