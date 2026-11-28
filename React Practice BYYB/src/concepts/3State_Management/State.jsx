//? If you will Not use useState Hook
// import React from 'react'
// const State = () => {
//     let counter = 0;
//     function change() {
//         counter = counter + 1
//         console.log(`Updated count : ${counter}`)
//     }
//     return (
//         <>
//             <h2>Count : {counter}</h2>
//             <button onClick={change}>Click</button>
//         </>
//     )
// }

// export default State

//? Local State Example :
import React from 'react'
import LocalState from './Component/LocalState.jsx'
const State = () => {
    return (
        <div>
            <LocalState />
        </div>
    )
}

export default State