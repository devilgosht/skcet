// import React, { useEffect, useState } from 'react'
// import {toast, ToastContainer} from "react-toastify";
// import "react-toastify/dist/ReactToastify.css"

// function Todo() {
//   const[todo, setTodo] = useState("");
//   const[allTodos, setAllTodos] = useState([]);
//   const[edit, setEdit] = useState(false);
//   const[editIndex, setEditIndex] = useState(null);

//   function addTodo(e)
//   {
//     e.preventDefault();
//     if(!todo)
//     {
//       toast.error("Empty TODO");
//       return;
//     }
//     if(todo.length < 5)
//     {
//       toast.warning("Too short TODO");
//       return;
//     }
//     let todos = JSON.parse(localStorage.getItem("todos")) || [];
//     todos.push(todo);
//     setAllTodos(todos);
//     localStorage.setItem("todos", JSON.stringify(todos));
//     setTodo("");
//     toast.success("Todo added successfully")
//   } 


//   useEffect(() => {
//     let todos = JSON.parse(localStorage.getItem("todos")) || [];
//     setAllTodos(todos);
//   }, []);

//   function handleDelete(index) {
//     let todos = JSON.parse(localStorage.getItem("todos"))
//     let Filtertodos = todos.filter((todo, i) => i != index);
//     setAllTodos(Filtertodos);
//     localStorage.setItem("todos", JSON.stringify(Filtertodos));
//     toast.success("Todo DELETED successfully");
//   }

//   function handleEdit(index){
//     setEdit(true);
//     setEditIndex(index);
//     setTodo(allTodos[index]);
//   }

//   function saveTodo(e){
//     e.preventDefault();
//     if(!todo)
//     {
//       toast.error("Empty TODO");
//       return;
//     }
//     if(todo.length < 5)
//     {
//       toast.warning("Too short TODO");
//       return;
//     }
//     let todos = JSON.parse(localStorage.getItem("todos"));
//     todos[editIndex] = todo;
//     setAllTodos(todos);
//     localStorage.setItem("todos", JSON.stringify(todos));
//     toast.success("Todo updated successfully");
//     setEdit(false);
//     setEditIndex(null);
//     setTodo("");
//   }
//   return (
//     <div>
//       <ToastContainer/>
//       <h1 className='title'>TO DO LIST</h1>
//       <div className='con'>
//         <input type="text" placeholder='  Enter TO DO' value={todo} onChange={(e)=>setTodo(e.target.value)}/>
//         <button onClick={addTodo}>  Add </button>
//       </div>
//       <div className='todos'>
//         {allTodos.map((todo, index)=>{
//           return (
//             <div key={index}>
//                 <p>{todo}</p>
//                 <div>
//                     {edit && editIndex==index && <input value={todo} onChange={(e)=>setTodo(e.target.value)}/> }
//                     {edit && editIndex==index ? (
//                         <button onClick={(e)=>saveTodo(e)}>save</button>
//                     ) : (
//                         <>
//                         <button onClick={()=>handleEdit(index)}>Edit</button>
//                         <button onClick={()=>handleDelete(index)}>Delete</button>
//                         </>
//                     )}
//                 </div>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// export default Todo