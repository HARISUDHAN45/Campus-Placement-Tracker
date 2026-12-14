
function ApplicationList({ applications }) {
  return (
    <section className="application-list-section">
      <div className="list-header">
        <h2 className="section-title">Recent Applications</h2>
        <span className="application-count">
          {applications.length} Applications
        </span>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <p>No applications added yet.</p>
          <span>Start tracking your placement journey by adding an application above.</span>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Application Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td className="company-name">{app.company}</td>
                  <td>{app.role}</td>
                  <td>
                    <span className={`status-badge status-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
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