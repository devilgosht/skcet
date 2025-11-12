import React, { useState } from 'react'
import {toast} from "react-toastify";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")

    function handleSignup(e){
        e.preventDefault();
        if(!name || !email || !password){
            <toast className="warning">("Please fill all the fields")</toast>;
            return;
        }
        const user = {name, email ,setPassword}
        let users = JSON.parse(localStorage.getItem("users")) || [];
        console.log(users)
        users.push(user);
        localStorage.setItem("users",JSON.stringify(users));
        toast.success("Signup successful");
    }
  return (
    <div>
      <form>
        <h1>Signup Page</h1>
        <input type="text" placeholder="fullname" onChange={(e) => setName(e.target.value)} /> 
        <br />
        <input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
        <br />
        <button onClick={handleSignup}>Submit</button>
      </form>
    </div>
  )
}
export default Signup

// import React from 'react'

// function Signup() {
//   return (
//     <div>
//       <h1>Signup Page</h1>
//     </div>
//   )
// }

// export default Signup
