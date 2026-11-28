// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [count, setCount] = useState(0)
//     function Increase() {
//         setCount(count + 1)
//     }
//     function Decrease() {
//         if (count > 0) {
//             setCount(count - 1)
//         }
//     }
//     return (
//         <div>
//             <div>
//                 <h1>Counter : {count}</h1>
//                 <h1>Counter : {count}</h1>
//                 <h1>Counter : {count}</h1>
//                 <div>
//                     <button onClick={Increase}>
//                         Inc
//                     </button>
//                     <br />
//                     <button onClick={Decrease}>
//                         Dec
//                     </button>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default LocalState


//? I want a pragraph to show or hide whenever i click the "Toggle button"

// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [isVesible, setIsVesible] = useState(false)
//     console.log(isVesible)
//     return (
//         <div>
//             <button onClick={() => setIsVesible(!isVesible)}>
//                 {isVesible ? 'Hide' : 'Show'} Text
//             </button>
//             {isVesible && <p>This is Secreate password</p>}
//         </div>
//     )
// }

// export default LocalState

//? Like Button

// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [liked, setLiked] = useState(false)
//     console.log(liked)
//     let lilkes = () => {
//         setLiked(!liked)
//     }
//     return (
//         <div>
//             <button onClick={lilkes}>
//                 {liked ? '❤️ Liked' : '🩵 Like'}
//             </button>
//             {liked && <p>You liked me ❤️</p>}
//         </div>
//     )
// }

// export default LocalState


//? Light and Dark theam
// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [theme, setTheme] = useState(false)
//     console.log(theme)
//     let changeTheme = () => {
//         setTheme(!theme)
//     }
//     return (
//         <div className={`min-h-screen p-10
//         ${theme
//                 ? 'bg-black text-white'
//                 : 'bg-white text-black'}`}>

//             <button onClick={changeTheme}>
//                 {theme ? 'Light' : 'Dark'}
//             </button>

//         </div>
//     )
// }

// export default LocalState


//? Task is Show password and hide password
// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [pass, setPass] = useState(false)
//     console.log(pass)
//     let changeVisibility = () => {
//         setPass(!pass)
//     }
//     return (
//         <div>

//             <input type=
//             {(pass == true) ? "text" : "password"}
//             placeholder='Enter The Password' />

//             <button onClick={changeVisibility}>
//                 {(pass == true) ? 'Hide' : 'Show'}
//             </button>

//         </div>
//     )
// }

// export default LocalState


//? Now we will pass multiple state


// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [name, setName] = useState("Rahul")
//     const [age, setAge] = useState(18)

//     return (
//         <div>
//             <h1>Name : {name}</h1>
//             <h1>Name : {age}</h1>
//             <button onClick={() => setName("Murgapa")}>
//                 Change Name
//             </button>
//             <br />
//             <button onClick={() => setAge(age + 1)}>
//                 Change Age
//             </button>

//         </div>
//     )
// }

// export default LocalState


//? Now we will pass an object


// import React from 'react'
// import { useState } from 'react'
// const LocalState = () => {
//     const [student, setStudent] = useState({
//         name: "Rahul",
//         age: 20,
//         city: "Delhi"
//     })
//     const changeCity = () => {
//         setStudent({ ...student, age: 25, city: "Odisha" })
//     }


//     return (
//         <div>
//             <h1>Name : {student.name}</h1>
//             <h3>Age : {student.age}</h3>
//             <h3>Age : {student.city}</h3>

//             <button onClick={changeCity}>
//                 Change city
//             </button>

//         </div>
//     )
// }

// export default LocalState


//? I want to show you how to change the input value of a form and how to change the state ?

import React from 'react'
import { useState } from 'react'
const LocalState = () => {
    const [name, setName] = useState("")
    const Change = (e) => {
        setName(e.target.value)
    }

    return (
        <div>
            <input className='' type="text" value={name} onChange={Change} />
            <p>Hello, {name || "Guest"}</p>
        </div>
    )
}

export default LocalState  