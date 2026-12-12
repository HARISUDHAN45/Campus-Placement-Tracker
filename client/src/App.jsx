
import { useState } from 'react'
import './App.css'
import ApplicationForm from './components/ApplicationForm'
import StatsSummary from './components/StatsSummary'

function App() {
  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Zoho",
      role: "Software Developer",
      status: "Interview"
    },
    {
      id: 2,
      company: "TCS",
      role: "Graduate Engineer Trainee",
      status: "Applied"
    },
    {
      id: 3,
      company: "Frigga Cloud",
      role: "Software Development Intern",
      status: "Assessment"
    }
  ])

  function handleAddApplication(newApplication) {
    setApplications((previousApplications) => [
      ...previousApplications,
      newApplication
    ])
  }

  return (
    <div className="dashboard">

      <h1>Campus Placement Tracker</h1>
      <p>Manage your placement applications in one place.</p>

      <ApplicationForm onAdd={handleAddApplication} />

      <StatsSummary applications={applications} />

      <h2 className="section-title">Recent Applications</h2>

      <div className="application-list">
        {applications.map((app) => (
          <div className="application-card" key={app.id}>
            <div>
              <h3>{app.company}</h3>
              <p>{app.role}</p>
            </div>

            <span className="status">
              {app.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}
export default App