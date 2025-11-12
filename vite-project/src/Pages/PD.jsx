import React, {useContext} from 'react'
import {ProductContext} from './Product'

function PD() {
    const {sp} = useContext(ProductContext);

  return 
    <div>
      <h1>{sp.title}</h1>
    </div>
  
}

export default PD;
