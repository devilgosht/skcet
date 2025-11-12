import React,{useContext, useState} from 'react'
import {ExpenseContext} from './ExpenseTracker'
function ExpenseForm() {
    const {setExpenses,expenses,setTotal,total,setName,name,setPrice,price}=useContext(ExpenseContext)
    const [error,setError]=useState(false)

    function handleSubmit(e){
       e.preventDefault();
       if(parseInt(price)<0){
        setError(true);
        return;
       }
       else{
        let items=expenses;
        items.push({name,price});
        setExpenses(items);
        setTotal(total+parseInt(price));
       }
    }
  return (
    <div>
        <form>
            <input type='text' placeholder='Product' onChange={(e)=>setName(e.target.value)} required/>
            <input type='number' placeholder='Amount' onChange={(e)=>setPrice(e.target.value)} required/>
            <button onClick={handleSubmit}>Add Expense</button>

            {error && <p style={{color:'red'}}>Price must be positive</p>}
        </form>
    </div>
  )
}

export default ExpenseForm
