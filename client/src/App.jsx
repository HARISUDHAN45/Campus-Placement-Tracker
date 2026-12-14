
import { useState } from 'react'
import './App.css'
import ApplicationForm from './components/ApplicationForm'
import StatsSummary from './components/StatsSummary'
import ApplicationList from './components/ApplicationList'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle
} from 'lucide-react'
function App() {
  const [applications, setApplications] = useState([])

  function handleAddApplication(newApplication) {
    setApplications((previousApplications) => [
      ...previousApplications,
      newApplication
    ])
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

          <section id="overview">
            <StatsSummary applications={applications} />
          </section>

          <section id="add-application">
            <ApplicationForm onAdd={handleAddApplication} />
          </section>

          <section id="applications">
            <ApplicationList applications={applications} />
          </section>
        </div>
      </main>
    </div>
  )
}
export default App