import React from "react";
import { Link } from "react-router-dom";

const Preparation = () => {
  return (
    <section className="preparation-section">
      <h2>Placement Preparation Hub</h2>
      <div className="prep-cards">
        <Link to="/preparation/aptitude" className="prep-card">
          <h3>Aptitude</h3>
          <p>Practice aptitude questions for placement exams.</p>
        </Link>
        <Link to="/preparation/technical" className="prep-card">
          <h3>Technical</h3>
          <p>Explore technical interview questions and coding problems.</p>
        </Link>
        <Link to="/preparation/hr" className="prep-card">
          <h3>HR</h3>
          <p>Prepare for HR interviews with commonly asked questions.</p>
        </Link>
        <Link to="/preparation/pypq" className="prep-card">
          <h3>Previous Year Questions</h3>
          <p>Check out past placement questions from top companies.</p>
        </Link>
      </div>
    </section>
  );
};

export default Preparation;
