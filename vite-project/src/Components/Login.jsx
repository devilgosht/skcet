// import React, { useState } from 'react'

// function Login() {
//     const [email, setEmail] =useState("");
//     const [password, setPassword] = useState("");

//     function handleLogin(e) {
//         e.preventDefault();
//         if(!email || !password) {
//             alert("Please fill all the fields");
//         }
//         let users =JSON.parse(localStorage.getItem("users")) || [];
//         for(user of users){
//             if(user.email === email){
//                 if(users.password == password) {
//                     alert("Login Successfull", user.name);
//                     return;
//                 }
//                 else{
//                     alert("Incorrect Password");
//                     return;
//                 }
//             }
//         }
//     }
//     alert("User not found");
//   return (
//     <div>
//         <h1>Login Form</h1>
//       <form>
//         <input type="email" placeholder='email' /> <br />
//         <input type="password" placeholder='password' /> <br />
//         <button onClick={handleLogin}>Submit</button>
//       </form>
//     </div>
//   )
// }
// export default Login

// import React from 'react'
// import { useNavigate } from 'react-router-dom';
// function Login() {
//     const navigate = useNavigate();
//     function handleLogin(){
//         navigate ('/dashboard');
//     }
//   return (
//     <div>
//       <h1>Login Page</h1>
//       <button onClick={handleLogin} >Login Now</button>
//     </div>
//   )
// }

// export default Login

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../App.css";

function Login({ setUser }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    const userData = { email, role };
    localStorage.setItem("loggedUser", JSON.stringify(userData));
    setUser(userData);

    toast.success(`Logged in successfully as ${role}!`);
    navigate("/");
  };

  return (
    <div className="login-container">
      <h1>Login Page</h1>
      <form className="login-form" onSubmit={handleLogin}>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
