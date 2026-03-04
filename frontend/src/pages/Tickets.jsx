import React from "react"
import { useState } from "react"
import { usePaginatedApi, useApi } from "../hooks/useApi"
import { useData } from "../contexts/DataContext"
import { Search, Filter, Plus, Eye, MessageSquare, Paperclip, Calendar, User } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import CreateTicketModal from "../components/CreateTicketModal"
import TicketDetailsModal from "../components/TicketDetailsModal"

const Tickets = () => {
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: "",
    page: 1,
  })
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const { updateTicket } = useData()

  const { data: tickets, loading, pagination, refetch } = usePaginatedApi("/api/tickets", { filters })
  const { data: users } = useApi("/api/users")

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }))
  }

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await updateTicket(ticketId, { status: newStatus })
      refetch()
    } catch (error) { }
  }

  const handleAssign = async (ticketId, userId) => {
    try {
      await updateTicket(ticketId, { assignedTo: userId || null })
      refetch()
    } catch (error) { }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical": return "priority-critical"
      case "High": return "priority-high"
      case "Medium": return "priority-medium"
      default: return "priority-low"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved": return "bg-green-500/20 text-green-400"
      case "In Progress": return "bg-blue-500/20 text-blue-400"
      case "Pending": return "bg-yellow-500/20 text-yellow-400"
      default: return "bg-gray-500/20 text-gray-400"
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white font-display tracking-tight">Maintenance Tickets</h1>
          <p className="text-sm text-gray-400 mt-1 font-light">Track and manage maintenance requests</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Ticket
        </button>
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="input pl-11"
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          </div>
          <select className="select" value={filters.status} onChange={(e) => handleFilterChange("status", e.target.value)}>
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
          <select className="select" value={filters.priority} onChange={(e) => handleFilterChange("priority", e.target.value)}>
            <option value="">All Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
          <button className="btn btn-secondary">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/5">
            <thead className="bg-white/[0.02]">
              <tr>
                {["Ticket", "Machine", "Priority", "Status", "Assigned To", "Created", "Actions"].map((h) => (
                  <th key={h} className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider font-display">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tickets?.map((ticket) => (
                <tr key={ticket._id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-200">{ticket.ticketNumber}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">{ticket.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300">{ticket.machine?.name}</div>
                    <div className="text-xs text-gray-500">{ticket.machine?.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      className={`text-xs rounded-full px-2 py-1 border-0 ${getStatusColor(ticket.status)}`}
                      value={ticket.status}
                      onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      className="text-xs rounded-full px-2 py-1 border-0 bg-white/[0.03] text-gray-300"
                      value={ticket.assignedTo?._id || ""}
                      onChange={(e) => handleAssign(ticket._id, e.target.value)}
                    >
                      <option value="">Unassigned</option>
                      {users?.map((u) => (
                        <option key={u._id} value={u._id}>{u.name}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-cyan-400 hover:text-cyan-300 p-1 rounded hover:bg-white/5 transition-colors" onClick={() => setSelectedTicket(ticket)}>
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/5 transition-colors">
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/5 transition-colors">
                        <Paperclip className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination?.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
            <div className="text-sm text-gray-400 font-mono">
              Page {pagination.currentPage} of {pagination.totalPages}
            </div>
            <div className="flex space-x-2">
              <button
                className="btn btn-secondary text-sm"
                disabled={pagination.currentPage === 1}
                onClick={() => handleFilterChange("page", filters.page - 1)}
              >
                Previous
              </button>
              <button
                className="btn btn-secondary text-sm"
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => handleFilterChange("page", filters.page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {tickets?.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="mx-auto h-12 w-12 text-gray-600" />
          <h3 className="mt-2 text-sm font-medium text-gray-300">No tickets found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a new maintenance ticket.</p>
          <div className="mt-6">
            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Ticket
            </button>
          </div>
        </div>
      )}

      {showCreateModal && (
        <CreateTicketModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false)
            refetch()
          }}
        />
      )}
      {selectedTicket && (
        <TicketDetailsModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onUpdate={() => refetch()}
          users={users}
        />
      )}
    </div>
  )
}

export default Tickets
