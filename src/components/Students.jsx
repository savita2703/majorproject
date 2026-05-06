import React, { useState, useEffect } from "react";

const Students = () => {
  const [appliedCompanies, setAppliedCompanies] = useState([]);
  const [upcomingDrives, setUpcomingDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentName = localStorage.getItem("userName") || "Student";
  const studentEmail = localStorage.getItem("userEmail") || "";

  useEffect(() => {
    Promise.all([
      fetch(`/api/applications?studentEmail=${encodeURIComponent(studentEmail)}`).then((r) => r.json()),
      fetch("/api/drives").then((r) => r.json()),
    ])
      .then(([apps, drives]) => {
        setAppliedCompanies(apps);
        setUpcomingDrives(drives);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [studentEmail]);

  const totalApplied = appliedCompanies.length;
  const totalSelected = appliedCompanies.filter((c) => c.status === "Selected").length;
  const progress = totalApplied > 0 ? Math.round((totalSelected / totalApplied) * 100) : 0;

  if (loading) {
    return <section className="students-section"><h2>Loading dashboard...</h2></section>;
  }

  return (
    <section className="students-section">
      <div className="dashboard">
        <h2>Welcome, {studentName}!</h2>

        {/* Placement Progress */}
        <div className="progress-section">
          <h3>Placement Progress</h3>
          <div className="progress-bar">
            <div className="progress-filled" style={{ width: `${progress}%` }}></div>
          </div>
          <p>{progress}% Selection Rate ({totalSelected} selected out of {totalApplied} applied)</p>
        </div>

        {/* Applied Companies */}
        <div className="applied-companies">
          <h3>Applied Companies</h3>
          {appliedCompanies.length === 0 ? (
            <p style={{ color: "#666", marginTop: "10px" }}>You haven't applied to any company yet. Go to Companies page to apply.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appliedCompanies.map((c, idx) => (
                  <tr key={idx}>
                    <td>{c.company}</td>
                    <td>{c.role}</td>
                    <td className={`status ${c.status.toLowerCase()}`}>{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Upcoming Placement Drives */}
        <div className="upcoming-drives">
          <h3>Upcoming Drives</h3>
          <div className="drive-cards">
            {upcomingDrives.map((d, idx) => (
              <div className="drive-card" key={idx}>
                <h4>{d.company}</h4>
                <p><strong>Role:</strong> {d.roles}</p>
                <p><strong>Date:</strong> {d.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Students;
