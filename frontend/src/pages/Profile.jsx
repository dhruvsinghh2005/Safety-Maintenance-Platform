import React from "react"
import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { User, Mail, Phone, Building, Shield, Edit, Save, X } from "lucide-react"
import axios from "axios"
import toast from "react-hot-toast"
const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL

const Profile = () => {
  const { user, fetchUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    department: user?.department || "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      await axios.put(`${API_BASE_URL}/api/auth/profile`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success("Profile updated successfully!")
      setIsEditing(false)
      if (fetchUser) fetchUser()
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      department: user?.department || "",
    })
    setIsEditing(false)
  }

  const handleChangePassword = async () => {
    toast("Change password functionality would be implemented here")
  }

  const getRoleDisplayName = (role) => {
    switch (role) {
      case "admin": return "Administrator"
      case "maintenance_engineer": return "Maintenance Engineer"
      case "safety_officer": return "Safety Officer"
      case "operator": return "Operator"
      default: return role
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case "admin": return "bg-purple-500/20 text-purple-400 border border-purple-500/30"
      case "maintenance_engineer": return "bg-blue-500/20 text-blue-400 border border-blue-500/30"
      case "safety_officer": return "bg-orange-500/20 text-orange-400 border border-orange-500/30"
      case "operator": return "bg-green-500/20 text-green-400 border border-green-500/30"
      default: return "bg-gray-500/20 text-gray-400 border border-gray-500/30"
    }
  }

  const getInitials = (name) => {
    if (!name) return "U"
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white font-display tracking-tight">Profile</h1>
        <p className="text-sm text-gray-400 mt-1 font-light">Manage your account information and preferences</p>
      </div>

      {/* Profile Header */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 p-[2px] shadow-lg shadow-cyan-500/20">
              <div className="h-full w-full rounded-full bg-[#0f172a] flex items-center justify-center text-white font-bold text-lg font-display">
                {getInitials(user?.name)}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white font-display">{user?.name}</h2>
              <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getRoleColor(user?.role)}`}>
                {getRoleDisplayName(user?.role)}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`btn ${isEditing ? "btn-secondary" : "btn-primary"}`}
            disabled={loading}
          >
            {isEditing ? (
              <><X className="h-4 w-4 mr-2" /> Cancel</>
            ) : (
              <><Edit className="h-4 w-4 mr-2" /> Edit Profile</>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="flex items-center text-sm font-medium text-gray-400 mb-1.5">
                <User className="h-4 w-4 mr-2 text-gray-500" /> Full Name
              </label>
              {isEditing ? (
                <input type="text" name="name" className="input" value={formData.name} onChange={handleChange} disabled={loading} />
              ) : (
                <p className="text-gray-200 px-4 py-2.5">{user?.name}</p>
              )}
            </div>

            <div>
              <label className="flex items-center text-sm font-medium text-gray-400 mb-1.5">
                <Mail className="h-4 w-4 mr-2 text-gray-500" /> Email Address
              </label>
              {isEditing ? (
                <input type="email" name="email" className="input" value={formData.email} onChange={handleChange} disabled={loading} />
              ) : (
                <p className="text-gray-200 px-4 py-2.5">{user?.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="flex items-center text-sm font-medium text-gray-400 mb-1.5">
                <Phone className="h-4 w-4 mr-2 text-gray-500" /> Phone Number
              </label>
              {isEditing ? (
                <input type="tel" name="phone" className="input" value={formData.phone} onChange={handleChange} disabled={loading} />
              ) : (
                <p className="text-gray-200 px-4 py-2.5">{user?.phone || "Not specified"}</p>
              )}
            </div>

            <div>
              <label className="flex items-center text-sm font-medium text-gray-400 mb-1.5">
                <Building className="h-4 w-4 mr-2 text-gray-500" /> Department
              </label>
              {isEditing ? (
                <select name="department" className="select" value={formData.department} onChange={handleChange} disabled={loading}>
                  <option value="">Select Department</option>
                  <option value="Rolling Mill">Rolling Mill</option>
                  <option value="Smelting">Smelting</option>
                  <option value="Casting">Casting</option>
                  <option value="Quality Control">Quality Control</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Safety">Safety</option>
                  <option value="Operations">Operations</option>
                </select>
              ) : (
                <p className="text-gray-200 px-4 py-2.5">{user?.department || "Not specified"}</p>
              )}
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-white/5">
            <button onClick={handleCancel} className="btn btn-secondary" disabled={loading}>Cancel</button>
            <button onClick={handleSave} className="btn btn-primary" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {/* Role Permissions */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-white mb-4 font-display flex items-center gap-2">
          <Shield className="h-5 w-5 text-cyan-400" />
          Role & Permissions
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Role:</span>
            <span className={`px-2 py-1 text-xs rounded-full ${getRoleColor(user?.role)}`}>
              {getRoleDisplayName(user?.role)}
            </span>
          </div>
          <div className="text-sm text-gray-400">
            <p className="mb-2">Your role grants you access to:</p>
            <ul className="list-disc list-inside space-y-1 ml-4 text-gray-300">
              {user?.role === "admin" && (
                <>
                  <li>Full system administration</li>
                  <li>User management</li>
                  <li>All reports and analytics</li>
                  <li>System configuration</li>
                </>
              )}
              {user?.role === "maintenance_engineer" && (
                <>
                  <li>Maintenance ticket management</li>
                  <li>Machine status updates</li>
                  <li>Maintenance scheduling</li>
                  <li>Technical reports</li>
                </>
              )}
              {user?.role === "safety_officer" && (
                <>
                  <li>Safety incident management</li>
                  <li>Safety reports and analytics</li>
                  <li>Corrective action tracking</li>
                  <li>Safety compliance monitoring</li>
                </>
              )}
              {user?.role === "operator" && (
                <>
                  <li>Report maintenance issues</li>
                  <li>View machine status</li>
                  <li>Report safety incidents</li>
                  <li>Basic dashboard access</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-white mb-4 font-display">Account Settings</h3>
        <div className="space-y-4">
          <button onClick={handleChangePassword} className="btn btn-secondary w-full md:w-auto">
            Change Password
          </button>
          <div className="text-sm text-gray-400 space-y-1">
            <p>Last login: <span className="text-gray-300">{user?.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : "N/A"}</span></p>
            <p>Account created: <span className="text-gray-300">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
