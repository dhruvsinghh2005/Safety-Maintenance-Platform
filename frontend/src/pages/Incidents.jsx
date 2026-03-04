import { useState } from "react"
import React from "react"
import { usePaginatedApi } from "../hooks/useApi"
import { useData } from "../contexts/DataContext"
import { Search, Filter, Plus, Eye, AlertTriangle, Calendar, FileText } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import CreateIncidentModal from "../components/CreateIncidentModal"

const Incidents = () => {
  const [filters, setFilters] = useState({
    type: "",
    severity: "",
    status: "",
    search: "",
    page: 1,
  })
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedIncident, setSelectedIncident] = useState(null)
  const { updateIncident } = useData()

  const { data: incidents, loading, pagination, refetch } = usePaginatedApi("/api/incidents", { filters })

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }))
  }

  const handleStatusChange = async (incidentId, newStatus) => {
    try {
      await updateIncident(incidentId, { status: newStatus })
      refetch()
    } catch (error) { }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "Critical": return "priority-critical"
      case "High": return "priority-high"
      case "Medium": return "priority-medium"
      default: return "priority-low"
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "Near Miss": return "⚠️"
      case "Injury": return "🩹"
      case "Property Damage": return "🔧"
      case "Environmental": return "🌱"
      case "Security": return "🔒"
      default: return "📋"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Closed": return "bg-green-500/20 text-green-400"
      case "Under Investigation": return "bg-blue-500/20 text-blue-400"
      case "Open": return "bg-red-500/20 text-red-400"
      default: return "bg-gray-500/20 text-gray-400"
    }
  }

  if (loading) return <LoadingSpinner />

  const openIncidents = incidents?.filter((i) => i.status === "Open").length || 0
  const underInvestigation = incidents?.filter((i) => i.status === "Under Investigation").length || 0
  const criticalSeverity = incidents?.filter((i) => i.severity === "Critical").length || 0
  const thisMonth =
    incidents?.filter((i) => {
      const incidentDate = new Date(i.incidentDate)
      const now = new Date()
      return incidentDate.getMonth() === now.getMonth() && incidentDate.getFullYear() === now.getFullYear()
    }).length || 0

  const statCards = [
    { label: "Open Incidents", value: openIncidents, icon: AlertTriangle, color: "red" },
    { label: "Under Investigation", value: underInvestigation, icon: FileText, color: "blue" },
    { label: "Critical Severity", value: criticalSeverity, icon: AlertTriangle, color: "orange" },
    { label: "This Month", value: thisMonth, icon: FileText, color: "green" },
  ]

  const colorStyles = {
    red: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", hoverBorder: "hover:border-red-500/40" },
    blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", hoverBorder: "hover:border-blue-500/40" },
    orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20", hoverBorder: "hover:border-orange-500/40" },
    green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20", hoverBorder: "hover:border-green-500/40" },
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white font-display tracking-tight">Safety Incidents</h1>
          <p className="text-sm text-gray-400 mt-1 font-light">Track and manage safety incidents and near-miss events</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Report Incident
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statCards.map((s) => {
          const Icon = s.icon
          const c = colorStyles[s.color]
          return (
            <div key={s.label} className={`card p-6 group ${c.hoverBorder} transition-all duration-300`}>
              <div className="flex items-center">
                <div className={`p-3 rounded-xl ${c.bg} ${c.text} ${c.border}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">{s.label}</p>
                  <p className="text-2xl font-bold text-white font-display">{s.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
            <input type="text" placeholder="Search incidents..." className="input pl-11" value={filters.search} onChange={(e) => handleFilterChange("search", e.target.value)} />
          </div>
          <select className="select" value={filters.type} onChange={(e) => handleFilterChange("type", e.target.value)}>
            <option value="">All Types</option>
            <option value="Near Miss">Near Miss</option>
            <option value="Injury">Injury</option>
            <option value="Property Damage">Property Damage</option>
            <option value="Environmental">Environmental</option>
            <option value="Security">Security</option>
          </select>
          <select className="select" value={filters.severity} onChange={(e) => handleFilterChange("severity", e.target.value)}>
            <option value="">All Severity</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
          <select className="select" value={filters.status} onChange={(e) => handleFilterChange("status", e.target.value)}>
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Closed">Closed</option>
          </select>
          <button className="btn btn-secondary">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Incidents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {incidents?.map((incident) => (
          <div key={incident._id} className="card p-6 hover:border-cyan-500/20 transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{getTypeIcon(incident.type)}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white font-display group-hover:text-cyan-400 transition-colors">{incident.incidentNumber}</h3>
                  <p className="text-xs text-gray-500">{incident.type}</p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(incident.severity)}`}>{incident.severity}</span>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(incident.status)}`}>{incident.status}</span>
              </div>
            </div>

            <h4 className="font-medium text-gray-200 mb-2">{incident.title}</h4>
            <p className="text-sm text-gray-400 mb-4 line-clamp-2">{incident.description}</p>

            <div className="space-y-2 mb-4">
              {[
                { label: "Location", value: incident.location },
                { label: "Department", value: incident.department },
                { label: "Incident Date", value: new Date(incident.incidentDate).toLocaleDateString() },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{item.label}:</span>
                  <span className="font-medium text-gray-300">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(incident.createdAt).toLocaleDateString()}
              </div>
              <div className="flex space-x-2">
                <button className="btn btn-secondary text-sm" onClick={() => setSelectedIncident(incident)}>
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </button>
                <select
                  className={`text-xs rounded-xl px-2 py-1 border-0 ${getStatusColor(incident.status)}`}
                  value={incident.status}
                  onChange={(e) => handleStatusChange(incident._id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="Under Investigation">Under Investigation</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination?.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400 font-mono">
            Page {pagination.currentPage} of {pagination.totalPages}
          </div>
          <div className="flex space-x-2">
            <button className="btn btn-secondary" disabled={pagination.currentPage === 1} onClick={() => handleFilterChange("page", filters.page - 1)}>Previous</button>
            <button className="btn btn-secondary" disabled={pagination.currentPage === pagination.totalPages} onClick={() => handleFilterChange("page", filters.page + 1)}>Next</button>
          </div>
        </div>
      )}

      {incidents?.length === 0 && (
        <div className="text-center py-12">
          <AlertTriangle className="mx-auto h-12 w-12 text-gray-600" />
          <h3 className="mt-2 text-sm font-medium text-gray-300">No incidents found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by reporting a safety incident.</p>
          <div className="mt-6">
            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Report Incident
            </button>
          </div>
        </div>
      )}

      {showCreateModal && (
        <CreateIncidentModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false)
            refetch()
          }}
        />
      )}
    </div>
  )
}

export default Incidents
