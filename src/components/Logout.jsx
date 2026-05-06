import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userType");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userId");
    setIsLoggedIn(false);

    const timer = setTimeout(() => {
      navigate("/");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate, setIsLoggedIn]);

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.text}>Logging you out...</h2>
        <p style={styles.subtext}>Redirecting to login page.</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
  },
  box: {
    background: "#fff",
    padding: "40px 60px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
  },
  text: {
    color: "#333",
    marginBottom: "10px",
  },
  subtext: {
    color: "#666",
  },
};

export default Logout;
