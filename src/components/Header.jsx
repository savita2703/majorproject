// import React from "react";
// import { Link } from "react-router-dom";

// const Header = () => {
//   const userType = localStorage.getItem("userType");

//   return (
//     <header>
//       <div className="container">
//         <h1>Student Placement Portal</h1>
//         <nav>
//           <ul>
//             {userType === "teacher" ? (
//               <>
//                 <li><Link to="/teacher-dashboard">Dashboard</Link></li>
//                 <li><Link to="/companies">Companies</Link></li>
//                 <li><Link to="/contact">Contact</Link></li>
//               </>
//             ) : (
//               <>
//                 <li><Link to="/home">Home</Link></li>
//                 <li><Link to="/companies">Companies</Link></li>
//                 <li><Link to="/students">Students</Link></li>
//                 <li><Link to="/contact">Contact</Link></li>
//                 <li><Link to="/preparation">Preparation</Link></li>
//               </>
//             )}
//             <li><Link to="/logout" style={{ marginLeft: "20px", color: "red" }}>Logout</Link></li>
//           </ul>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Header;
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const userType = localStorage.getItem("userType");

  return (
    <header>
      <div className="container">
        <h1>{userType === "teacher" ? "Placement Desk" : "Career Launch"}</h1>
        <nav>
          <ul>
            {userType === "teacher" ? (
              <>
                <li><Link to="/teacher-dashboard">Dashboard</Link></li>
                <li><Link to="/companies">Companies</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/companies">Companies</Link></li>
                <li><Link to="/students">Students</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/preparation">Preparation</Link></li>
              </>
            )}
            <li><Link to="/logout" style={{ marginLeft: "20px", color: "red" }}>Logout</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;