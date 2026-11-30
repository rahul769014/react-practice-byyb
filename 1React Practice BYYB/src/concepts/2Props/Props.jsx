/* 

? PROPS:

! Propes is an in-build object which is used to send data from a parent Component to the child component.

! Data Flow in one direction

! Parent → Child
! The child receives the data from the parent.

? Props are (Immutable):
todo 1 A child component cannot modify the props it only receives. 
todo 2 They are read-only as it is an object with a reference type.

? Props make Component reusable:
! Props allow you to write a single Component structure and reuse it multiple times with different data.



*/

import React from 'react'
import Parents from './Component/Parents.jsx'
const Props = () => {
  return (
    <div>
      <Parents/>
    </div>
  )
}

export default Props
