import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./components/Home";
import Registration from "./components/Registration";
import Companies from "./components/Companies";
import ApplyNow from "./components/ApplyNow";
import Preparation from "./components/Preparation";
import Students from "./components/Students";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Logout from "./components/Logout";
import Aptitude from "./components/Aptitude";
import Arithmetic from "./components/Arithmetic";
import Technical from "./components/Technical";
import HRQuestions from "./components/HRQuestions";
import PreviousYearQuestions from "./components/PreviousYearQuestions";
import TeacherDashboard from "./components/TeacherDashboard";
import DataInterpretation from "./components/DataInterpretation";
import VerbalAbility from "./components/VerbalAbility";
import LogicalReasoning from "./components/LogicalReasoning";
import VerbalReasoning from "./components/VerbalReasoning";
import NonverbalReasoning from "./components/NonverbalReasoning";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const userType = localStorage.getItem("userType");

  useEffect(() => {
    const handleStorageChange = () => {
      const status = localStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {isLoggedIn && <Header />}

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn
              ? <Navigate to={userType === "teacher" ? "/teacher-dashboard" : "/home"} />
              : <Login />
          }
        />

        {isLoggedIn ? (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/apply/:companyName" element={<ApplyNow />} />
            <Route path="/preparation" element={<Preparation />} />
            <Route path="/students" element={<Students />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/logout" element={<Logout setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/preparation/aptitude" element={<Aptitude />} />
            <Route path="/preparation/technical" element={<Technical />} />
            <Route path="/preparation/hr" element={<HRQuestions />} />
            <Route path="/preparation/pypq" element={<PreviousYearQuestions />} />
            <Route path="/aptitude/arithmetic" element={<Arithmetic />} />
            <Route path="/aptitude/data-interpretation" element={<DataInterpretation />} />
            <Route path="/aptitude/verbal-ability" element={<VerbalAbility />} />
            <Route path="/aptitude/logical-reasoning" element={<LogicalReasoning />} />
            <Route path="/aptitude/verbal-reasoning" element={<VerbalReasoning />} />
            <Route path="/aptitude/nonverbal-reasoning" element={<NonverbalReasoning />} />
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/" />} />
        )}
      </Routes>

      {isLoggedIn && <Footer />}
    </Router>
  );
}

export default App;
