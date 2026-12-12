
import { useState } from 'react'
function ApplicationForm({ onAdd }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')
  function handleSubmit(event) {
    event.preventDefault()
    const newApplication = {
      id: Date.now(),
      company: company.trim(),
      role: role.trim(),
      status: status
    }
    onAdd(newApplication)
    setCompany('')
    setRole('')
    setStatus('Applied')
  }
  return (
    <section className="form-section">
      <h2>Add New Application</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="company">Company Name</label>
          <input
            id="company"
            type="text"
            placeholder="Enter company name"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="role">Job Role</label>
          <input
            id="role"
            type="text"
            placeholder="Enter job role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="status">Application Status</label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <button type="submit">Add Application</button>
      </form>
    </section>
  )
}
export default ApplicationForm