import React from "react";
import { Link } from "react-router-dom"; // so button can redirect

const Home = () => {
  return (
    <section className="home-section">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-text">
          <h1>Welcome to the Student Placement Portal</h1>
          <p>
            Connect with top companies, track your applications, and achieve your dream career.
          </p>
          {/* Redirect to Registration */}
          <Link to="/register">
            <button className="get-started-btn">Get Started</button>
          </Link>
        </div>
      </div>

      {/* About Section */}
      <section className="about-section">
        <h2>About Our Placement Cell</h2>
        <p>
          The College Placement Cell bridges the gap between students and
          employers. Our mission is to guide students toward their dream
          careers by offering resources, training sessions, and opportunities to
          interact with leading industries.
        </p>
        <p>
          Every year, our students get placed in top multinational companies
          with impressive packages and roles that suit their expertise.
        </p>
      </section>

      {/* Features Section */}
      <div className="features">
        <h2>Why Choose Us</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Top Companies</h3>
            <p>Get access to the best companies visiting your college.</p>
          </div>
          <div className="feature-card">
            <h3>Real-time Updates</h3>
            <p>Track your application status instantly.</p>
          </div>
          <div className="feature-card">
            <h3>Easy Registration</h3>
            <p>Sign up quickly and start applying for drives.</p>
          </div>
        </div>
      </div>

      
      
    </section>
  );
};

export default Home;
// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Home.css";
 
// const STATS = [
//   { num: "387+", label: "Students Placed" },
//   { num: "96", label: "Companies" },
//   { num: "12", label: "Active Drives" },
//   { num: "25 LPA", label: "Highest Package" },
// ];
 
// const QUICK_LINKS = [
//   {
//     title: "AI Job Matcher",
//     sub: "Skills → best-fit jobs",
//     path: "/ai-matcher",
//     bg: "#1e3a5f",
//     iconColor: "#38bdf8",
//     icon: (
//       <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
//         <rect x="2" y="2" width="8" height="8" rx="2" fill="#38bdf8" />
//         <rect x="12" y="12" width="8" height="8" rx="2" fill="#38bdf8" />
//         <rect x="12" y="2" width="8" height="8" rx="2" fill="#38bdf8" opacity=".3" />
//         <rect x="2" y="12" width="8" height="8" rx="2" fill="#38bdf8" opacity=".3" />
//       </svg>
//     ),
//   },
//   {
//     title: "Apply Now",
//     sub: "Browse open drives",
//     path: "/companies",
//     bg: "#14532d",
//     iconColor: "#4ade80",
//     icon: (
//       <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
//         <rect x="3" y="2" width="16" height="18" rx="2" stroke="#4ade80" strokeWidth="1.5" fill="none" />
//         <path d="M7 8h8M7 12h5" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
//       </svg>
//     ),
//   },
//   {
//     title: "Preparation",
//     sub: "Aptitude · Tech · HR",
//     path: "/preparation",
//     bg: "#431407",
//     iconColor: "#fb923c",
//     icon: (
//       <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
//         <circle cx="11" cy="11" r="8" stroke="#fb923c" strokeWidth="1.5" fill="none" />
//         <path d="M11 7v4l3 2" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" />
//       </svg>
//     ),
//   },
//   {
//     title: "My Applications",
//     sub: "Track your status",
//     path: "/students",
//     bg: "#3b0764",
//     iconColor: "#c084fc",
//     icon: (
//       <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
//         <path d="M11 3L13 8h6l-4.8 3.6 1.8 6L11 14l-5 3.6 1.8-6L3 8h6z" fill="#c084fc" opacity=".8" />
//       </svg>
//     ),
//   },
// ];
 
// const DRIVES = [
//   { company: "Amazon", date: "May 10, 2026", role: "SDE-1", package: "18 LPA", slots: 5 },
//   { company: "Wipro", date: "May 15, 2026", role: "Software Engineer", package: "7 LPA", slots: 20 },
//   { company: "Cognizant", date: "May 20, 2026", role: "Associate", package: "6.5 LPA", slots: 30 },
// ];
 
// const Home = () => {
//   const navigate = useNavigate();
//   const userName = localStorage.getItem("userName") || "Student";
 
//   return (
//     <div className="home-wrapper">
 
//       {/* Hero — Split Layout */}
//       <section className="hero-split">
//         <div className="hero-left">
//           <div className="season-badge">PLACEMENT SEASON 2026</div>
//           <h1 className="hero-title">
//             Get Placed at Your<br />
//             <span className="hero-highlight">Dream Company</span>
//           </h1>
//           <p className="hero-sub">
//             Smart AI matching · Real-time drives · Complete interview prep
//           </p>
//           <div className="hero-btns">
//             <button className="btn-primary" onClick={() => navigate("/ai-matcher")}>
//               Find My Jobs
//             </button>
//             <button className="btn-secondary" onClick={() => navigate("/preparation")}>
//               Start Prep
//             </button>
//           </div>
//         </div>
 
//         <div className="hero-right">
//           {STATS.map((s) => (
//             <div className="stat-card" key={s.label}>
//               <div className="stat-num">{s.num}</div>
//               <div className="stat-label">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </section>
 
//       {/* Quick Links */}
//       <section className="quick-section">
//         <h2 className="section-title">Quick Access</h2>
//         <div className="quick-grid">
//           {QUICK_LINKS.map((q) => (
//             <Link to={q.path} key={q.title} className="quick-card" style={{ background: q.bg }}>
//               <div className="quick-icon">{q.icon}</div>
//               <div className="quick-title">{q.title}</div>
//               <div className="quick-sub">{q.sub}</div>
//               <div className="quick-arrow">→</div>
//             </Link>
//           ))}
//         </div>
//       </section>
 
//       {/* Upcoming Drives */}
//       <section className="drives-section">
//         <div className="drives-header">
//           <h2 className="section-title">Upcoming Placement Drives</h2>
//           <Link to="/companies" className="see-all-link">See all →</Link>
//         </div>
//         <div className="drives-list">
//           {DRIVES.map((d) => (
//             <div className="drive-row" key={d.company}>
//               <div className="drive-logo">{d.company.slice(0, 2).toUpperCase()}</div>
//               <div className="drive-info">
//                 <div className="drive-company">{d.company}</div>
//                 <div className="drive-role">{d.role}</div>
//               </div>
//               <div className="drive-meta">
//                 <div className="drive-date">{d.date}</div>
//                 <div className="drive-pkg">{d.package}</div>
//               </div>
//               <div className="drive-slots">{d.slots} slots</div>
//               <Link to={`/apply/${d.company}`}>
//                 <button className="drive-apply-btn">Apply</button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </section>
 
//       {/* About */}
//       <section className="about-section">
//         <div className="about-card">
//           <h2 className="about-title">About Our Placement Cell</h2>
//           <p className="about-text">
//             Our Placement Cell bridges students and top employers. Every year, students
//             get placed in leading MNCs with impressive packages. We provide resources,
//             training sessions, and direct company interactions to help you land your dream role.
//           </p>
//           <div className="about-stats">
//             <div className="about-stat"><span>10+</span> Years Active</div>
//             <div className="about-stat"><span>92%</span> Placement Rate</div>
//             <div className="about-stat"><span>500+</span> Alumni Network</div>
//           </div>
//         </div>
//       </section>
 
//     </div>
//   );
// };
 
// export default Home;


