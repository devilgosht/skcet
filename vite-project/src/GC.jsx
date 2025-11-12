import React, { use } from 'react'
// import GCC from './GCC'
import { moneyContext } from './App'

function GC() {
    const {money, setMoney} = useContext(moneyContext)
  return (
    <div>
      <h1> GC : {money}</h1>
      {/* <GCC money={money}/> */}
      <button onClick={()=>setMoney(money+1000)}>Increment</button>
    </div>
  )
}

export default GC
