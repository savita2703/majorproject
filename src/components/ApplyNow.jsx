import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ApplyNow = () => {
  const { companyName } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`/api/companies/${encodeURIComponent(companyName)}`)
      .then((res) => res.json())
      .then((data) => {
        setCompany(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [companyName]);

  const handleApply = async () => {
    const studentName = localStorage.getItem("userName") || "Student";
    const studentEmail = localStorage.getItem("userEmail") || "";
    const userType = localStorage.getItem("userType");

    if (userType === "teacher") {
      alert("Teachers cannot apply to companies.");
      return;
    }

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          studentEmail,
          company: companyName,
          role: company.roles ? company.roles[0] : "Software Engineer",
        }),
      });
      const data = await res.json();

      if (data.success) {
        setMessage("Application submitted successfully!");
        setTimeout(() => navigate("/companies"), 1500);
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage("Server error. Make sure the backend is running.");
    }
  };

  if (loading) {
    return <section className="apply-section"><h2>Loading...</h2></section>;
  }

  if (!company || company.message) {
    return <h2 style={{ textAlign: "center", padding: "50px" }}>Company details not found</h2>;
  }

  return (
    <section className="apply-section">
      <div className="apply-card">
        <h1>{companyName}</h1>
        <p><strong>Location:</strong> {company.location}</p>
        <p><strong>Eligibility:</strong> {company.eligibility}</p>
        <p><strong>Last Date:</strong> {company.lastDate}</p>
        <p><strong>Description:</strong> {company.description}</p>

        <button className="apply-btn" onClick={handleApply}>Apply Now</button>

        {message && (
          <p style={{
            marginTop: "15px",
            textAlign: "center",
            fontWeight: "bold",
            color: message.includes("success") ? "green" : "orange"
          }}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
};

export default ApplyNow;
