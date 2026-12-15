
import { useState, useEffect } from 'react'
import './App.css'
import ApplicationForm from './components/ApplicationForm'
import StatsSummary from './components/StatsSummary'
import ApplicationList from './components/ApplicationList'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle
} from 'lucide-react'
const API_URL = 'http://localhost:5000/api/applications'
function App() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch applications when the page loads
  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to load applications')
        }

        const data = await response.json()
        setApplications(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Save a new application to MongoDB
  async function handleAddApplication(newApplication) {
    try {
      setError('')

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newApplication)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add application')
      }

      setApplications((previousApplications) => [
        data.application,
        ...previousApplications
      ])
      return true
    } catch (error) {
      setError(error.message)
      return false
    }
  }

// Update an application
async function handleUpdateApplication(id, updatedApplication) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedApplication)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Update failed')
    }

    setApplications((previousApplications) =>
      previousApplications.map((app) =>
        app._id === id ? data.application : app
      )
    )

    return true
  } catch (error) {
    setError(error.message)
    return false
  }
}

// Delete an application
async function handleDeleteApplication(id) {
  if (!window.confirm('Are you sure you want to delete this application?')) {
    return
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Delete failed')
    }

    setApplications((previousApplications) =>
      previousApplications.filter((app) => app._id !== id)
    )
  } catch (error) {
    setError(error.message)
  }
}


  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">CP</div>
          <h2>CampusTrack</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="nav-link active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>

          <a href="#applications" className="nav-link">
            <BriefcaseBusiness size={20} />
            <span>Applications</span>
          </a>

          <a href="#add-application" className="nav-link">
            <PlusCircle size={20} />
            <span>Add Application</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>Campus Placement Tracker</p>
          <span>Manage your career journey</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Campus Placement Tracker</h1>
            <p>Welcome! Track your placement progress here.</p>
          </div>
        </header>

        <div className="dashboard-content">
          {loading && <p>Loading applications...</p>}

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <section id="overview">
            <StatsSummary applications={applications} />
          </section>

          <section id="add-application">
            <ApplicationForm onAdd={handleAddApplication} />
          </section>

          <section id="applications">
            <ApplicationList
                applications={applications}
                onUpdate={handleUpdateApplication}
                onDelete={handleDeleteApplication}
            />
          </section>
        </div>
      </main>
    </div>
  )
}

export default App