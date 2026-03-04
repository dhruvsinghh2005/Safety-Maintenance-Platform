import React from "react"
import { useState } from "react"
import { useData } from "../contexts/DataContext"
import { X } from "lucide-react"

const CreateMachineModal = ({ onClose, onSuccess }) => {
  const { createMachine } = useData()
  const [formData, setFormData] = useState({
    name: "",
    machineId: "",
    department: "Rolling Mill",
    location: "",
    model: "",
    manufacturer: "",
    installationDate: "",
    specifications: { capacity: "", power: "", dimensions: "", weight: "" },
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createMachine(formData)
      onSuccess()
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith("specifications.")) {
      const specField = name.split(".")[1]
      setFormData({ ...formData, specifications: { ...formData.specifications, [specField]: value } })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

        <div className="inline-block align-bottom glass-panel rounded-[20px] text-left overflow-hidden shadow-glass transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="px-6 pt-6 pb-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white font-display tracking-wide">Add New Machine</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Machine Name</label>
                  <input type="text" name="name" required className="input" value={formData.name} onChange={handleChange} placeholder="e.g., Rolling Mill #3" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Machine ID</label>
                  <input type="text" name="machineId" required className="input" value={formData.machineId} onChange={handleChange} placeholder="e.g., RM-003" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Department</label>
                  <select name="department" className="select" value={formData.department} onChange={handleChange}>
                    <option value="Rolling Mill">Rolling Mill</option>
                    <option value="Smelting">Smelting</option>
                    <option value="Casting">Casting</option>
                    <option value="Quality Control">Quality Control</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
                  <input type="text" name="location" required className="input" value={formData.location} onChange={handleChange} placeholder="e.g., Building A - Floor 1" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Model</label>
                  <input type="text" name="model" required className="input" value={formData.model} onChange={handleChange} placeholder="e.g., RM-2000X" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Manufacturer</label>
                  <input type="text" name="manufacturer" required className="input" value={formData.manufacturer} onChange={handleChange} placeholder="e.g., SteelTech Industries" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Installation Date</label>
                <input type="date" name="installationDate" required className="input" value={formData.installationDate} onChange={handleChange} />
              </div>

              <div className="border-t border-white/5 pt-4">
                <h4 className="text-sm font-medium text-white mb-3 font-display">Specifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Capacity</label>
                    <input type="text" name="specifications.capacity" className="input" value={formData.specifications.capacity} onChange={handleChange} placeholder="e.g., 500 tons/hour" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Power</label>
                    <input type="text" name="specifications.power" className="input" value={formData.specifications.power} onChange={handleChange} placeholder="e.g., 2000 kW" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Dimensions</label>
                    <input type="text" name="specifications.dimensions" className="input" value={formData.specifications.dimensions} onChange={handleChange} placeholder="e.g., 15m x 8m x 6m" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Weight</label>
                    <input type="text" name="specifications.weight" className="input" value={formData.specifications.weight} onChange={handleChange} placeholder="e.g., 150 tons" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-white/5">
                <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                <button type="submit" disabled={loading} className="btn btn-primary disabled:opacity-50">
                  {loading ? "Creating..." : "Create Machine"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateMachineModal
