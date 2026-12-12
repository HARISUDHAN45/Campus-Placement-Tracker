
function StatsSummary({ applications }) {
  const totalApplications = applications.length

  const interviewCount = applications.filter(
    app => app.status === "Interview"
  ).length

  const assessmentCount = applications.filter(
    app => app.status === "Assessment"
  ).length

  const selectedCount = applications.filter(
    app => app.status === "Selected"
  ).length

  return (
    <section className="stats-container">

      <div className="stat-card">
        <h2>{totalApplications}</h2>
        <p>Total Applications</p>
      </div>

      <div className="stat-card">
        <h2>{interviewCount}</h2>
        <p>Interviews</p>
      </div>

      <div className="stat-card">
        <h2>{assessmentCount}</h2>
        <p>Assessments</p>
      </div>

      <div className="stat-card">
        <h2>{selectedCount}</h2>
        <p>Selected</p>
      </div>

    </section>
  )
}

export default StatsSummary
