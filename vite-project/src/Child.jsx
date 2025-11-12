import React from 'react'
import GC from './GC'
import {moneyContext} from './App'
import { useOutletContext } from 'react-router-dom'

function Child() {
    const money = useContext(moneyContext)
  return (
    <div>
      {/* <h1>Child : {money} </h1> */}
      {/* <GC money ={money} /> */}
      <h1>Name : { name } </h1>
      <GC />
    </div>
  )
}

export default Child
