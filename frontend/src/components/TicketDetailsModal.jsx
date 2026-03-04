import React from "react"
import { useState } from "react"
import { useData } from "../contexts/DataContext"
import { useAuth } from "../contexts/AuthContext"
import { X, Paperclip, Calendar, User, Clock } from "lucide-react"

const TicketDetailsModal = ({ ticket, onClose, onUpdate, users }) => {
  const { addTicketComment, updateTicket } = useData()
  const { user } = useAuth()
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(false)
  const [assigning, setAssigning] = useState(false)

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (newComment.trim()) {
      setLoading(true)
      try {
        await addTicketComment(ticket._id, newComment)
        setNewComment("")
        onUpdate()
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }
  }

  const handleAssign = async (userId) => {
    setAssigning(true)
    try {
      await updateTicket(ticket._id, { assignedTo: userId || null })
      onUpdate()
    } catch (error) {
    } finally {
      setAssigning(false)
    }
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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

        <div className="inline-block align-bottom glass-panel rounded-[20px] text-left overflow-hidden shadow-glass transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="px-6 pt-6 pb-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white font-display tracking-wide">{ticket.ticketNumber}</h3>
                <p className="text-sm text-gray-400">{ticket.title}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-2 font-display">Description</h4>
                  <p className="text-sm text-gray-300 bg-white/[0.03] p-4 rounded-xl border border-white/5">{ticket.description}</p>
                </div>

                {/* Comments */}
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-4 font-display">Comments ({ticket.comments?.length || 0})</h4>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {ticket.comments?.map((comment) => (
                      <div key={comment._id} className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-white">{comment.user?.name}</span>
                          <span className="text-xs text-gray-500 font-mono">{new Date(comment.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-gray-300">{comment.comment}</p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddComment} className="mt-4">
                    <textarea
                      className="textarea"
                      rows={3}
                      placeholder="Add a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    />
                    <div className="mt-2 flex justify-end">
                      <button type="submit" disabled={loading || !newComment.trim()} className="btn btn-primary disabled:opacity-50">
                        {loading ? "Adding..." : "Add Comment"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Status & Priority */}
                <div className="card p-4">
                  <h4 className="text-sm font-medium text-white mb-3 font-display">Status & Priority</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Status:</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(ticket.status)}`}>{ticket.status}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Priority:</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>{ticket.priority}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Category:</span>
                      <span className="text-sm font-medium text-gray-300">{ticket.category}</span>
                    </div>
                  </div>
                </div>

                {/* Machine Info */}
                <div className="card p-4">
                  <h4 className="text-sm font-medium text-white mb-3 font-display">Machine Details</h4>
                  <div className="space-y-2">
                    {[
                      { label: "Name", value: ticket.machine?.name },
                      { label: "ID", value: ticket.machine?.machineId },
                      { label: "Department", value: ticket.machine?.department },
                      { label: "Location", value: ticket.machine?.location },
                    ].map((item) => (
                      <div key={item.label}>
                        <span className="text-xs text-gray-500">{item.label}:</span>
                        <p className="text-sm font-medium text-gray-300">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* People */}
                <div className="card p-4">
                  <h4 className="text-sm font-medium text-white mb-3 font-display">People</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-xs text-gray-500">Reported by</p>
                        <p className="text-sm font-medium text-gray-300">{ticket.reportedBy?.name}</p>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center mb-1.5">
                        <User className="h-4 w-4 text-gray-500 mr-2" />
                        <p className="text-xs text-gray-500">Assigned to</p>
                      </div>
                      <select
                        className="select text-sm"
                        value={ticket.assignedTo?._id || ""}
                        onChange={(e) => handleAssign(e.target.value)}
                        disabled={assigning}
                      >
                        <option value="">Unassigned</option>
                        {users?.map((u) => (
                          <option key={u._id} value={u._id}>{u.name} ({u.role?.replace("_", " ")})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="card p-4">
                  <h4 className="text-sm font-medium text-white mb-3 font-display">Timeline</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-xs text-gray-500">Created</p>
                        <p className="text-sm font-medium text-gray-300">{new Date(ticket.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                    {ticket.estimatedHours && (
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-500 mr-2" />
                        <div>
                          <p className="text-xs text-gray-500">Estimated Hours</p>
                          <p className="text-sm font-medium text-gray-300">{ticket.estimatedHours}h</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Attachments */}
                {ticket.attachments?.length > 0 && (
                  <div className="card p-4">
                    <h4 className="text-sm font-medium text-white mb-3 font-display">Attachments</h4>
                    <div className="space-y-2">
                      {ticket.attachments.map((attachment, index) => (
                        <div key={index} className="flex items-center">
                          <Paperclip className="h-4 w-4 text-gray-500 mr-2" />
                          <span className="text-sm text-cyan-400 hover:text-cyan-300 cursor-pointer">{attachment.originalName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketDetailsModal
