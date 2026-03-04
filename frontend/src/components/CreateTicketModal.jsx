import { useState } from "react"
import React from "react"
import { useData } from "../contexts/DataContext"
import { useAuth } from "../contexts/AuthContext"
import { useApi } from "../hooks/useApi"
import { X } from "lucide-react"

const CreateTicketModal = ({ onClose, onSuccess }) => {
  const { createTicket } = useData()
  const { user } = useAuth()
  const { data: machines } = useApi("/api/machines")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    machine: "",
    priority: "Medium",
    category: "Mechanical",
    estimatedHours: "",
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createTicket({
        ...formData,
        estimatedHours: formData.estimatedHours ? Number(formData.estimatedHours) : null,
      })
      onSuccess()
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

        <div className="inline-block align-bottom glass-panel rounded-[20px] text-left overflow-hidden shadow-glass transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="px-6 pt-6 pb-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white font-display tracking-wide">Create Maintenance Ticket</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Title</label>
                <input type="text" name="title" required className="input" value={formData.title} onChange={handleChange} placeholder="Brief description of the issue" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Machine</label>
                <select name="machine" required className="select" value={formData.machine} onChange={handleChange}>
                  <option value="">Select a machine</option>
                  {machines?.map((machine) => (
                    <option key={machine._id} value={machine._id}>{machine.name} ({machine.machineId})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Priority</label>
                  <select name="priority" className="select" value={formData.priority} onChange={handleChange}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Category</label>
                  <select name="category" className="select" value={formData.category} onChange={handleChange}>
                    <option value="Electrical">Electrical</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Hydraulic">Hydraulic</option>
                    <option value="Pneumatic">Pneumatic</option>
                    <option value="Software">Software</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Estimated Hours</label>
                <input type="number" name="estimatedHours" className="input" value={formData.estimatedHours} onChange={handleChange} placeholder="Estimated repair time" min="0" step="0.5" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
                <textarea name="description" required rows={4} className="textarea" value={formData.description} onChange={handleChange} placeholder="Detailed description of the issue..." />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-white/5">
                <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                <button type="submit" disabled={loading} className="btn btn-primary disabled:opacity-50">
                  {loading ? "Creating..." : "Create Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateTicketModal
