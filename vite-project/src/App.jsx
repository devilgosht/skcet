import { createContext } from 'react'
//import { useState } from 'react'
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import HelloWorld from './components/HelloWorld'
// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div>
//       {/* <HelloWorld name={'john'} email={'john12@gmail.com'}/>
//       <HelloWorld name={'banner'} email={'banner12@gmail.com'}/>
//       <HelloWorld name={'peter'} email={'peter12@gmail.com'}/>
//       <HelloWorld name={'erik'} email={'erik12@gmail.com'}/> */}
//       <HelloWorld/> 
//     </div>
//   )
// }
// export default App

// import React from "react";
// import Profile from "./Components/profile";
// const App=()=>{
//   return (
//     <div>
//  
//     </div>
//   )
// }

// import React from "react";
// import Profile from "./components/Profile";

// function App(){
//     return (
//         <div>
//         <h1>User Profiles</h1>
//         <Profile
//           name= "Billie"
//           username= "billie01"
//           email="billie@example.com"
//           about="Creative full-stack engineer with a focus on modern JavaScript frameworks."
//         />
//         <Profile
//           name="Finneas"
//           username="finneas_dev"
//           email="finneas@example.com"
//           about="Backend architect specializing in microservices, APIs, and scalable systems."
//         />
//         <Profile
//           name="Catherine_code"
//           username="cami_dev"
//           email="Catherine@example.com"
//           about="UI/UX designer turned React developer with a passion for accessible design.
//           The component must render data dynamically from props without hardcoding values inside Profile."
//         />
//         </div>

//     );
// };
// export default App;

// import React, {useState, useEffect} from 'react';
// import Comp1 from './components/comp1';
// function App() {
//   const [count, setCount] = useState(0);
//   const [type, setType] = useState("EVEN");
//   function inc() {
//     setCount(count+1);
//   }
//   function dec() {
//     setCount(count-1);
//   }
//   useEffect(() => {
//     setType(count%2==0 ? "EVEN" : "ODD")
//   }, [count]);
//   return (
//     <div>
//       <comp1 count= {count} type = {type}/>
//       <button onClick={inc}>Increment</button>
//       <button onClick={dec}>Decrement</button>
//     </div>
//   )
// }
// export default App

// import React, { useState } from 'react';
// import Login from './Components/Login';
// import Signup from './Components/Signup';
// function App() {
//   const [page, setPage] = useState("login");
//   return (
//     <div>
//       <button onClick={() => setPage("login")}> Login Page</button>
//       <button onClick={() => setPage("signup")}>Signup Page</button>
//       {page==="login" ? <Login/>: <Signup/>}
//     </div>
//   )
// }
// export default App

// import React from 'react';
// import Todo from './Components/Todo';
// import './App.css';
// function App() {
//   return (
//     <div>
//       <Todo/>
//     </div>
//   )
// }
// export default App

// import React, {Component} from 'react';
// import Class from './Components/Class';
// import Home from './Components/Home';
// function App() {
//   return (
//     <div>
//       {/* <Home/> */}
//       <Class/>
//     </div>
//   )
// }
// export default App

// import React from 'react';
// import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
// import Home from "./Components/Home";
// import Login from "./Components/Login";
// import Signup from "./Components/Signup";
// import Header from "./Components/Header";
// import PNF from "./Components/PNF";
// import { ToastContainer } from 'react-toastify';
// import './App.css'

// function App() {
//   return (
//     <div>
//       <Router>
//         <Header/>
//         <Routes>
//           <Route exact path = "/" element ={<Home/>} />
//           <Route exact path = "/login" element ={<Login/>} />
//           <Route exact path = "/signup" element ={<Signup/>} />
//           <Route exact path = "*" element ={<PNF/>} />
//         </Routes>
//       </Router>
//     </div>
//   );
// }
// export default App

// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./Components/Home";
// import Login from "./Components/Login";
// import Header from "./Components/Header";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "./App.css";

// function App() {
//   const [user, setUser] = useState(null);
//   useEffect(() => {
//     const savedUser = JSON.parse(localStorage.getItem("loggedUser"));
//     if (savedUser) setUser(savedUser);
//   }, []);
//   return (
//     <div>
//       <Router>
//         <Header user={user} setUser={setUser} />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//         </Routes>
//       </Router>
//       <ToastContainer position="top-center" autoClose={2000} />
//     </div>
//   );
// }
// export default App;

// import React, { useState, useEffect } from "react";
// import Post from "./Components/Post";
// function App() {
//   return (
//     <div>
//       <Post/>
//     </div>
//   )
// }
// export default App;

// import React from "react";
// import Animal from "./Practicecodes.jsx/Animal";

// function App() {
//   return (
//     <div>
//       <Animal />
//     </div>
//   );
// }

// export default App;

// import React from "react";
// import LoginForm from "./Practicecodes.jsx/Form"

// function App() {
//   return (
//     <div>
//       <LoginForm />
//     </div>
//   );
// }

// export default App;

// import React, { Component } from "react";
// import HelloWorld from "./Components/HelloWorld";

// class App extends Component {
//   render() {
//     return (
//       <div>
//       {/* //<div style={{ textAlign: "center", marginTop: "50px" }}>
//         //<h1>My First React App</h1> */}
//         <HelloWorld />
//       </div>
//     );
//   }
// }

// export default App;

// import React from "react";
// import HelloWorld from "./Components/HelloWorld";

// function App() {
//   return (
//     <div>
//     {/* // <div style={{ textAlign: "center", marginTop: "50px" }}>
//     //   <h1>My First React App</h1> */}
//       <HelloWorld />
//     </div>
//   );
// }
// export default App;

// import React from 'react'

// function App() {
//   return (
//     <div>
//       <h1> Data1 ENV : {process.env.REACT_APP_VAR1} </h1>
//       <h1> Mode : {process.env.NODE_ENV} </h1>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// function App() {
//   const sitename = process.env.REACT_APP_SITE_NAME || "My Awesome Website";
//   const theme = process.env.REACT_APP_THEME_COLOR || "green";
//   return (
//     <div className='App' style={{backgroundColor : theme }}>
//       <h1>{sitename}</h1>
//       <P>The theme color is {theme}! </P>
//     </div>
//   )
// }
// export default App

// import React, { useState, createContext } from 'react'
// import Child from './Child'
// export const userContext = createContext()
// function App() {
//   const [money, setMoney] = useState(1000)
//   const [name, setName] = useState("Azzu")
//   return (
//     <div>
//       {/* <h1>Money in APP : {money} </h1> */}
//       {/* <Child money ={money} /> */}
//       <moneyContext.Provider value ={{money, setMoney, name}} >
//         <Child/>
//       </moneyContext.Provider>
//     </div>
//   )
// }
// export default App


// import React from 'react'
// import ExpenseTracker from './Components/ExpenseTracker'
// function App() {
//   return (
//     <div>
//       <ExpenseTracker/>
//     </div>
//   )
// }
// export default App

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import Product from './Pages/Product';
import PNJ from './Pages/PNJ';
import Header from './Components/Header';
import PD from './Pages/PD';
import { ProductContext } from './Pages/Product';

export const productContext = createContext();

function App() {
  const [sp, setSp] = useState([])
  const [cart, setCart] = useState([])
  return (
    <ProductContext.Provider value={{sp, setSp, cart, setCart}} >
    <div>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/product-details" element={<PD />} />
          <Route path="*" element={<PNJ />} />
        </Routes>
      </Router>
    </div>
    </ProductContext.Provider>
  );
}

export default App;
