import React from "react"
import { useState } from "react"
import { useApi } from "../hooks/useApi"
import { useData } from "../contexts/DataContext"
import { Calendar, Plus, Filter, Clock, User, Settings, ChevronLeft, ChevronRight } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"

const Maintenance = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState("calendar")
  const [filters, setFilters] = useState({
    status: "",
    machine: "",
    assignedTo: "",
  })
  const { updateMaintenanceSchedule } = useData()

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth() + 1

  const { data: schedules, loading, refetch } = useApi(`/api/maintenance/calendar/${year}/${month}`, {
    dependencies: [year, month, JSON.stringify(filters)],
  })

  const { data: machines } = useApi("/api/machines")

  const getDaysInMonth = (date) => {
    const y = date.getFullYear()
    const m = date.getMonth()
    const firstDay = new Date(y, m, 1)
    const lastDay = new Date(y, m + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    const days = []
    for (let i = 0; i < startingDayOfWeek; i++) days.push(null)
    for (let day = 1; day <= daysInMonth; day++) days.push(new Date(y, m, day))
    return days
  }

  const getSchedulesForDate = (date) => {
    if (!date || !schedules) return []
    const dateStr = date.toISOString().split("T")[0]
    return schedules.filter((schedule) => {
      const scheduleDate = new Date(schedule.scheduledDate).toISOString().split("T")[0]
      return scheduleDate === dateStr
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed": return "bg-green-500/20 text-green-400"
      case "In Progress": return "bg-blue-500/20 text-blue-400"
      case "Scheduled": return "bg-yellow-500/20 text-yellow-400"
      case "Overdue": return "bg-red-500/20 text-red-400"
      default: return "bg-gray-500/20 text-gray-400"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical": return "border-l-red-500"
      case "High": return "border-l-orange-500"
      case "Medium": return "border-l-yellow-500"
      default: return "border-l-blue-500"
    }
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  const handleStatusChange = async (scheduleId, newStatus) => {
    try {
      await updateMaintenanceSchedule(scheduleId, { status: newStatus })
      refetch()
    } catch (error) { }
  }

  if (loading) return <LoadingSpinner />

  const days = getDaysInMonth(currentDate)
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

  const filteredSchedules = schedules?.filter((schedule) => {
    if (filters.status && schedule.status !== filters.status) return false
    if (filters.machine && schedule.machine?._id !== filters.machine) return false
    if (filters.assignedTo && schedule.assignedTo?._id !== filters.assignedTo) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white font-display tracking-tight">Preventive Maintenance</h1>
          <p className="text-sm text-gray-400 mt-1 font-light">Schedule and track maintenance activities</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex rounded-xl overflow-hidden border border-white/10">
            <button
              className={`px-4 py-2 text-sm font-medium transition-all ${view === "calendar" ? "bg-blue-600 text-white" : "bg-surface-dark text-gray-400 hover:text-white"
                }`}
              onClick={() => setView("calendar")}
            >
              Calendar
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium transition-all ${view === "list" ? "bg-blue-600 text-white" : "bg-surface-dark text-gray-400 hover:text-white"
                }`}
              onClick={() => setView("list")}
            >
              List
            </button>
          </div>
          <button className="btn btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Maintenance
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select className="select" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
          <select className="select" value={filters.machine} onChange={(e) => setFilters({ ...filters, machine: e.target.value })}>
            <option value="">All Machines</option>
            {machines?.map((machine) => (
              <option key={machine._id} value={machine._id}>{machine.name}</option>
            ))}
          </select>
          <select className="select" value={filters.assignedTo} onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}>
            <option value="">All Assignees</option>
          </select>
          <button className="btn btn-secondary">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {view === "calendar" ? (
        <div className="card p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white font-display">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex space-x-2">
              <button onClick={() => navigateMonth(-1)} className="btn btn-secondary p-2">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => setCurrentDate(new Date())} className="btn btn-secondary text-sm">
                Today
              </button>
              <button onClick={() => navigateMonth(1)} className="btn btn-secondary p-2">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-400 bg-white/[0.02] rounded-lg font-display">
                {day}
              </div>
            ))}

            {days.map((day, index) => {
              const daySchedules = day ? getSchedulesForDate(day) : []
              const isToday = day && day.toDateString() === new Date().toDateString()

              return (
                <div
                  key={index}
                  className={`min-h-[120px] p-2 border border-white/5 rounded-lg ${day ? "bg-surface-dark/50 hover:bg-white/[0.03]" : "bg-transparent"
                    } ${isToday ? "ring-2 ring-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.2)]" : ""} transition-all`}
                >
                  {day && (
                    <>
                      <div className={`text-sm font-medium mb-2 ${isToday ? "text-cyan-400" : "text-gray-300"}`}>
                        {day.getDate()}
                      </div>
                      <div className="space-y-1">
                        {daySchedules.slice(0, 3).map((schedule) => (
                          <div
                            key={schedule._id}
                            className={`text-xs p-1 rounded border-l-2 ${getPriorityColor(schedule.priority)} bg-white/[0.03]`}
                          >
                            <div className="font-medium truncate text-gray-300">{schedule.title}</div>
                            <div className="text-gray-500 truncate">{schedule.machine?.name}</div>
                          </div>
                        ))}
                        {daySchedules.length > 3 && (
                          <div className="text-xs text-cyan-400">+{daySchedules.length - 3} more</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSchedules?.map((schedule) => (
            <div key={schedule._id} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-white font-display">{schedule.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(schedule.status)}`}>{schedule.status}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center">
                      <Settings className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-300">{schedule.machine?.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-300">{new Date(schedule.scheduledDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-300">{schedule.estimatedDuration}h</span>
                    </div>
                  </div>

                  {schedule.description && <p className="text-sm text-gray-400 mb-4">{schedule.description}</p>}

                  {schedule.assignedTo && (
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-300">Assigned to {schedule.assignedTo.name}</span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button className="btn btn-secondary text-sm">Edit</button>
                  <select
                    className={`text-xs rounded-xl px-2 py-1 border-0 ${getStatusColor(schedule.status)}`}
                    value={schedule.status}
                    onChange={(e) => handleStatusChange(schedule._id, e.target.value)}
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          {filteredSchedules?.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="mx-auto h-12 w-12 text-gray-600" />
              <h3 className="mt-2 text-sm font-medium text-gray-300">No maintenance scheduled</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by scheduling preventive maintenance.</p>
              <div className="mt-6">
                <button className="btn btn-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Maintenance
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Maintenance
