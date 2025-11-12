// import React from 'react'
// import { Link } from 'react-router-dom'
// function Header() {
//   return (
//     <div id='navigation'>
//       <Link to ='/'>Home</Link>
//       <Link to ='/login'>Login</Link>
//       {/* <Link to ='/signup'>Register</Link> */}
//     </div>
//   )
// }

// export default Header

// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import "../App.css";

// function Header({ user, setUser }) {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("loggedUser");
//     setUser(null);
//     toast.info("Logged out successfully!");
//     navigate("/");
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-logo">🎓 College Feedback System</div>
//       <div className="nav-links">
//         <Link to="/" className="nav-btn">🏠 Home</Link>

//         {user ? (
//           <button className="nav-btn logout-btn" onClick={handleLogout}>
//             🚪 Logout ({user.role})
//           </button>
//         ) : (
//           <Link to="/login" className="nav-btn">🔐 Login</Link>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Header;

// import React from 'react';

// const Header = () => {
//   return (
//     <div id="Header">
//       <h1>Hello John</h1>
//     </div>
//   );
// };
// export default Header;

// import React, { Component } from 'react';
// class Hero extends Component {
//   render() {
//     return (
//       <div id="Hero">
//         <h2>Welcome to my website!</h2>
//         <p>Learn and grow</p>
//       </div>
//     );
//   }
// }
// export default Hero;

// import React from 'react';
// import Header from './components/Header';
// import Hero from './components/Hero';
// function App() {
//   return (
//     <div className="App">
//       <Header />
//       <main>
//         <Hero />
//       </main>
//     </div>
//   );
// }
// export default App;

import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <div className="header">
      <div className="brand">Brand Name</div>
      <div>
        <Link to="/" className="links">Home</Link>
        <Link to="/products" className="links">Products</Link>
      </div>
    </div>
  );
}

export default Header;
