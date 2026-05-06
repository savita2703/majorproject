import React, { useState, useEffect } from "react";

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [drives, setDrives] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/applications").then((r) => r.json()),
      fetch("/api/drives").then((r) => r.json()),
    ])
      .then(([apps, drivesData]) => {
        setStudents(apps);
        setDrives(drivesData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();

      if (data.success) {
        setStudents(students.map((s) => (s.id === id ? { ...s, status: newStatus } : s)));
      }
    } catch (err) {
      alert("Error updating status");
    }
  };

  const filteredStudents = filter === "All" ? students : students.filter((s) => s.status === filter);
  const totalPlaced = students.filter((s) => s.status === "Selected").length;
  const totalPending = students.filter((s) => s.status === "Pending").length;
  const totalRejected = students.filter((s) => s.status === "Rejected").length;

  if (loading) {
    return <section className="dashboard"><h2>Loading dashboard...</h2></section>;
  }

  return (
    <section className="dashboard" style={{ maxWidth: "1100px" }}>
      <h2>Placement Cell Dashboard</h2>

      {/* Stats Cards */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginBottom: "30px" }}>
        <div className="feature-card" style={{ width: "180px", textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "#4caf50" }}>{totalPlaced}</h3>
          <p>Students Placed</p>
        </div>
        <div className="feature-card" style={{ width: "180px", textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "#ff9800" }}>{totalPending}</h3>
          <p>Pending</p>
        </div>
        <div className="feature-card" style={{ width: "180px", textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "#f44336" }}>{totalRejected}</h3>
          <p>Rejected</p>
        </div>
        <div className="feature-card" style={{ width: "180px", textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "#1E3A8A" }}>{students.length}</h3>
          <p>Total Applications</p>
        </div>
      </div>

      {/* Filter */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold", marginRight: "10px" }}>Filter by Status:</label>
        {["All", "Selected", "Pending", "Rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "8px 16px",
              margin: "0 5px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: filter === status ? "#1E3A8A" : "#e0e0e0",
              color: filter === status ? "#fff" : "#333",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Students Table */}
      <div className="applied-companies">
        <h3 style={{ color: "#1E3A8A", marginBottom: "15px" }}>Student Applications</h3>
        {filteredStudents.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>No applications found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.studentName}</td>
                  <td>{student.studentEmail}</td>
                  <td>{student.company}</td>
                  <td>{student.role}</td>
                  <td>
                    <span className={`status ${student.status.toLowerCase()}`}>{student.status}</span>
                  </td>
                  <td>
                    <select
                      value={student.status}
                      onChange={(e) => handleStatusChange(student.id, e.target.value)}
                      style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #ccc", cursor: "pointer" }}
                    >
                      <option value="Selected">Selected</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Upcoming Drives */}
      <div className="upcoming-drives">
        <h3 style={{ color: "#1E3A8A", marginBottom: "15px", textAlign: "center" }}>Upcoming Placement Drives</h3>
        <div className="drive-cards">
          {drives.map((drive, idx) => (
            <div className="drive-card" key={idx}>
              <h3 style={{ color: "#1E3A8A" }}>{drive.company}</h3>
              <p><strong>Date:</strong> {drive.date}</p>
              <p><strong>Roles:</strong> {drive.roles}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeacherDashboard;
