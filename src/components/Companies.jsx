import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Companies = () => {
  const [companiesData, setCompaniesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/companies")
      .then((res) => res.json())
      .then((data) => {
        setCompaniesData(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <section className="companies-section"><h2>Loading companies...</h2></section>;
  }

  return (
    <section className="companies-section">
      <h2>Upcoming Drive For Top Recruiting Companies</h2>
      <div className="company-grid">
        {companiesData.map((company, idx) => (
          <div className="company-card" key={idx}>
            <img src={company.logo} alt={company.name} className="company-logo" />
            <h3>{company.name}</h3>
            <p><strong>Roles:</strong> {company.roles.join(", ")}</p>
            <p><strong>Salary:</strong> {company.salary}</p>
            <Link to={`/apply/${encodeURIComponent(company.name)}`}>
              <button className="apply-btn">Apply Now</button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Companies;
