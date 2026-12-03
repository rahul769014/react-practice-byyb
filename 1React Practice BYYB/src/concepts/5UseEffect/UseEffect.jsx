//? Run after every Reander
// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         console.log("Component Re-render" + count)
//     })

//     let changeState = () => {
//         setCount(count + 1)
//     }

//     return (
//         <div>
//             <h1>Count : {count}</h1>
//             <button onClick={changeState}>Increase</button>
//         </div>
//     )
// }

// export default UseEffect

//? Run Onse
// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         console.log("Component Re-render" + count)
//     }, [])

//     let changeState = () => {
//         setCount(count + 1)
//     }

//     return (
//         <div>
//             <h1>Count : {count}</h1>
//             <button onClick={changeState}>Increase</button>
//         </div>
//     )
// }

// export default UseEffect

//? Run With Dependency
// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     const [count, setCount] = useState(0)
//     const [name, setName] = useState("")

//     useEffect(() => {
//         console.log("Component Re-render")
//     }, [name, count])

//     let changeState = () => {
//         setCount((prev) => prev + 1)
//         setName("Rohit")
//     }

//     return (
//         <div>
//             <h1>Name:{name}</h1>
//             <h1>Count : {count}</h1>
//             <button onClick={changeState}>Increase</button>
//         </div>
//     )
// }

// export default UseEffect

//? Updating the DOM manipulate if we want to show in title bar
// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         document.title = `Count : ${count}`
//         console.log("Component Re-render" + count)
//     }, [count])

//     let changeState = () => {
//         setCount((prev) => prev + 1)
//     }

//     return (
//         <div>
//             <h1>Count : {count}</h1>
//             <button onClick={changeState}>Increase</button>
//         </div>
//     )
// }

// export default UseEffect

//? Setting up timer we can use timer in useEffect() .

// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     const [second, setSecond] = useState(0)

//     useEffect(() => {
//         console.log(second)
//         const interval = setInterval(() => {
//             setSecond((prev) => prev + 1)
//         }, 1000);

//         return () => {
//             clearInterval(interval)
//             console.log("Timer Cleared")
//         }

//     }, [second])



//     return (
//         <div>
//             <h1>Second : {second}</h1>
//         </div>
//     )
// }

// export default UseEffect

//? We can use useEffect to start and stop listening to browser events (like window resize)

// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     // Save the starting width and height of the browser window
//     const [width, setWidth] = useState(window.innerWidth)
//     const [height, setHeight] = useState(window.innerHeight)

//     useEffect(() => {
//         // This function runs whenever the window size changes and updates the state
//         const handleResize = () => {
//             setWidth(window.innerWidth)
//             setHeight(window.innerHeight)
//         }

//         // Start listening to the browser's "resize" event
//         window.addEventListener("resize", handleResize);

//         // Cleanup function: stops listening when this component is removed from the screen
//         return () => {
//             window.removeEventListener("resize", handleResize);
//             console.log("unsubscribing from resize event")
//         }
//     }, []) // Empty [] means: set up the listener only once when the component first loads

//     return (
//         <div>
//             <h1>Window Width and Height Tracker</h1>
//             <p>Current Width:{width}px</p>
//             <p>Current Height:{height}px</p>
//         </div>
//     )
// }

// export default UseEffect


//? How to fetch data from a server using useEffect

// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     // Store the list of users we get from the server (starts as an empty array)
//     const [users, setUsers] = useState([])

//     useEffect(() => {
//         // Ask the server for the users data
//         fetch('https://jsonplaceholder.typicode.com/users')
//             // Convert the server response into JSON format
//             .then(response => response.json())
//             // Save the received user list into state
//             .then(json => setUsers(json))
//             // Show any error in the console if the request fails
//             .catch(err => console.error(err))
//     }, []) // Empty [] means: fetch the data only once when the component first loads

//     return (
//         <div>
//             <h1>User List</h1>
//             {/* Loop through the users array and show each user's id and name */}
//             {
//                 users.map((user, ind) => {
//                     return <li key={ind}>{user.id}-{user.name}</li>
//                 })
//             }
//         </div>
//     )
// }

// export default UseEffect

//? fatching the data using async and await
// import React, { useState, useEffect } from 'react'

// const UseEffect = () => {
//     // Store the list of users we get from the server (starts as an empty array)
//     const [users, setUsers] = useState([])

//     async function fatchData() {
//         let res = await fetch('https://jsonplaceholder.typicode.com/users')
//         let data = await res.json()
//         console.log(data)
//         setUsers(data)

//     }

//     useEffect(() => {
//         fatchData()
//     }, [])

//     return (
//         <div>
//             <h1>User List</h1>
//             {/* Loop through the users array and show each user's id and name */}
//             {
//                 users.map((user, ind) => {
//                     return <li key={ind}>{user.id}-{user.name}</li>
//                 })
//             }
//         </div>
//     )
// }

// export default UseEffect

//? Fatching the data using axios
import React, { useState, useEffect } from 'react'
import axios from 'axios'

const UseEffect = () => {
    // Store the list of users we get from the server (starts as an empty array)
    const [users, setUsers] = useState([])

    async function fatchData() {
        let res = await axios.get('https://jsonplaceholder.typicode.com/users')
        let { data } = res
        console.log(data)
        setUsers(data)

    }

    useEffect(() => {
        fatchData()
    }, [])

    return (
        <div>
            <h1>User List</h1>
            {/* Loop through the users array and show each user's id and name */}
            {
                users.map((user, ind) => {
                    return <li key={ind}>{user.id}-{user.name}</li>
                })
            }
        </div>
    )
}

export default UseEffect