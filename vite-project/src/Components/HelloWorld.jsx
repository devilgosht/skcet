// import React from 'react'
//const { useEffect } = require("react");
// function HelloWorld() {
//   return (
//     <div>
//        <h1> Hello World </h1>
//     </div>
//   )
// }
// export default HelloWorld

// import React, { Component } from 'react'
// export default class HelloWorld extends Component {
//   render () {
//     //let {name, id}=this.props
//     let data=true
//     return (
//     <div>
//       <h1>Did you logged in : {data ? 'yes' : 'no'}</h1>
//       {
//         !data && <h1>Hloo User</h1>
//       }
//     </div>
//     )
//   }
// }
// export default HelloWorld

// import React from 'react'
// function HelloWorld(props) {
//   return (
//     <div>
//       <h1>{props.name}</h1>
//       <h2>{props.email}</h2>
//     </div>
//   )
// }
// export default HelloWorld

// import React from "react";
// const Profile=({ name, username, email, about }) =>{
//     return (
//         <div className = "Profile">
//             <h2>{name}</h2>
//             <p>@{username}</p>
//             <p>{email}</p>
//             <p>{about}</p>
//         </div>
//     );
// };
// export default Profile;  

// import React from 'react'
// function HelloWorld() { 
//   let[count, setCount] = useState(10)
//   let increment=()=>{
//     setCount(count+1)
//   }
//   let decrement=()=>{
//     setCount(count-1)
//   }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick ={increment}> Increment</button>
//       <button onClick ={decrement}> Decrement</button>
//     </div>
//   )
// }
// export default HelloWorld

// import React, { Component } from 'react'
// export default class HelloWorld extends Component {
//   render () {
//     //let {name, id}=this.props
//     let data=true
//     return (
//     <div>
//       <h1>Did you logged in : {data ? 'yes' : 'no'}</h1>
//       {
//         !data && <h1>Hloo User</h1>
//       }
//     </div>
//     )
//   }
// }
// HelloWorld.defaultProps={
//   name:'xyz',
//   email:'xyz@gmail.com'
// }

// import React from 'react'
// function HelloWorld({name='xyz', email='xyz@gmail.com'}) {
//   return (
//     <div>
//       <h1>Name:{name}</h1>
//       <h1>email:{email}</h1>
//       <h1>hlwolll</h1>
//     </div>
//   )
// }
// export default HelloWorld

// import React from 'react'
// function HelloWorld(props) {
//   return (
//     <div>
//       <h1>{props.name}</h1>
//       <h2>{props.email}</h2>
//       <h1>hlwo</h1>
//     </div>
//   )
// }
// export default HelloWorld

// import React from 'react'
// function HelloWorld() {
//   let eventhandler=()=>{
//     console.log('hoverd')
//   }
//   let keyboard=()=>{
//     console.log('button pressed')
//   }
//   return (
//     <div onMouseOver={eventhandler} style={{background:'blue'}}>
//       <h1>hello</h1>
//       <input type="text" onKeyUp={keyboard}/>
//     </div>

//     <div onMouseDown={eventhandler} style={{background:'blue'}}>
//       <h1>hello</h1>
//       <input type="text" onKeyUp={keyboard}/>
//     </div>

//     <div onMouseEnter={eventhandler} style={{background:'blue'}}>
//       <h1>hello</h1>
//       <input type="text" onKeyUp={keyboard}/>
//     </div>
//   )
// }
// export default HelloWorld

// import React, { useState } from 'react'
// function HelloWorld() {
//   let[count, setCount]=useState(0)
//   let add=()=>{
//     setCount(count+1)
//   }
//   let sub=()=>{
//     setCount(count-1)
//   }
//   return (
//     <div>
//       <h1>Count value:{count}</h1>
//       <button onClick={add}>Increment</button>
//       <button onClick={sub}>Decrement</button>
//     </div>
//   )
// }
// export default HelloWorld

// import React, { useState } from 'react'
// function HelloWorld() {
//   let [name,setname]=useState('')
//   let handlesubmit =(event)=>{
//     event.preventDefault()
//     console.log(name)
//   }
//   let handlechange=(event)=>{
//     setname(event.target.value)
//     console.log(event.target.value)
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="name">Name</label>
//         <input type="text" id="name" placeholder='Enter the name' onChange={handlechange}></input>
//         <br/>
//            <button type='submit'>Submit</button>
//         
//       </form>
//     </div>
//   )
// }
// export default HelloWorld

// import React, { useState } from 'react'

// function HelloWorld() {
//   let [name,setname]=useState("");
//   let [error,seterror]=useState("");
//   let handlesubmit =(event)=>{
//     event.preventDefault();
//     console.log(name)
//     if(name.trim()===""){
//       seterror("Enter the data");
//     }
//   }
//   let handlechange=(event)=>{
//     setname(event.target.value);
//     console.log(event.target.value);
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="name">Name</label>
//         <input type="text" id="name" placeholder='Enter the name' onChange={handlechange}/>
//         <br/>
//            <button type='submit'>Submit</button>
        
//       </form>
//       {
//         error &&(
//           <>
//             {/* <p style={{color : 'red'}}>Enter all fileds</p> */}
//             <p style={{color:"red"}}>{error}</p>
//           </>
//         )
//       }
//     </div>
//   )
// }

// export default HelloWorld

// import React, { useRef } from 'react'

// function HelloWorld() {
// // function LoginForm() {
//   const emailInputRef = useRef(null);
//   const passwordInputRef = useRef(null);

//   const handlesubmit=(event)=>{
//     event.preventDefault();
//     const formData = {
//       email: emailInputRef.current.value,
//       password: passwordInputRef.current.value
//     };

//     console.log(formData);
//     emailInputRef.current.value ="";
//     passwordInputRef.current.value = "";
//     emailInputRef.current.focus();
//   };

//   return (
//     <div>
//       <h2>Login Form</h2>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="email">Email:</label>
//         <br/>
//         <input
//           type="email"
//           id="email"
//           ref={emailInputRef}
//           placeholder="Enter your email"
//           required
//         />
//         <label htmlFor="password">Password:</label>
//         <br/>
//         <input
//           type="password"
//           id="password"
//           ref={emailInputRef}
//           placeholder="Enter your password"
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// // export default LoginForm;
// export default HelloWorld

// import React, { Component } from "react";

// class HelloWorld extends Component {
//   render() {
//     return (
//       <div>
//         <p>Hello, World!</p>
//       </div>
//     );
//   }
// }

// export default HelloWorld;

// import React from "react";
// function HelloWorld() {
//   return (
//     <div>
//       <p>Hello, World!</p>
//     </div>
//   );
// }
// export default HelloWorld;

