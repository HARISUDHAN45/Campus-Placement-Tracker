
import { useState } from 'react'

function ApplicationList({ applications, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)

  const [editForm, setEditForm] = useState({
    company: '',
    role: '',
    status: 'Applied',
    notes: ''
  })

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  // Load application details into edit form
  function handleEdit(app) {
    setEditingId(app._id)

    setEditForm({
      company: app.company,
      role: app.role,
      status: app.status,
      notes: app.notes || ''
    })
  }

  // Handle edit form changes
  function handleChange(e) {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    })
  }

  // Save updated application
  async function handleSave(id) {
    const success = await onUpdate(id, editForm)

    if (success) {
      setEditingId(null)
    }
  }

  // Search and filter applications
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      app.company.toLowerCase().includes(search) ||
      app.role.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <section className="application-list-section">

      {/* List heading */}
      <div className="list-header">
        <h2 className="section-title">Recent Applications</h2>

        <span className="application-count">
          {applications.length} Applications
        </span>
      </div>

      {/* Search and filter */}
      <div className="filter-controls">
        <input
          type="text"
          placeholder="Search company or job role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Application list */}
      {applications.length === 0 ? (
        <div className="empty-state">
          <p>No applications added yet.</p>
          <span>
            Start tracking your placement journey by adding an application above.
          </span>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="empty-state">
          <p>No matching applications found.</p>
          <span>Try another company name, job role, or status.</span>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="applications-table">

            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Application Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app._id}>

                  {editingId === app._id ? (
                    <>
                      <td>
                        <input
                          name="company"
                          value={editForm.company}
                          onChange={handleChange}
                        />
                      </td>

                      <td>
                        <input
                          name="role"
                          value={editForm.role}
                          onChange={handleChange}
                        />
                      </td>

                      <td>
                        <select
                          name="status"
                          value={editForm.status}
                          onChange={handleChange}
                        >
                          <option>Applied</option>
                          <option>Assessment</option>
                          <option>Interview</option>
                          <option>Selected</option>
                          <option>Rejected</option>
                        </select>
                      </td>

                      <td>
                        <button onClick={() => handleSave(app._id)}>
                          Save
                        </button>

                        <button onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="company-name">
                        {app.company}
                      </td>

                      <td>{app.role}</td>

                      <td>
                        <span
                          className={`status-badge status-${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>

                      <td>
                        <button onClick={() => handleEdit(app)}>
                          Edit
                        </button>

                        <button onClick={() => onDelete(app._id)}>
                          Delete
                        </button>
                      </td>
                    </>
                  )}

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </section>
  )
}

export default ApplicationList