
//? We can pass different Props types of data:


// import React from 'react'
// import Child from './Child.jsx'
// const Parents = () => {
//     const skills = ["HTML","CSS","JavaScript","Chemistry"]
//     const student = {
//         course: "MERN Stack Developer",
//         city: "Odisha",
//         email: "rahul@gmail.com"
//     }
//     const handleContact = () =>{
//         alert("Contacting the sturdent...");
//     }
//   return (
//     <div>
//       <Child
//       name = "Rohan"
//       age={21}
//       isEnrolled={true}
//       skills = {skills}
//       student = {student}
//       onContact={handleContact}
//       heading={<h2>Student Profile</h2>}
//       >
//         <p>Hi I am Rahul Good Day</p>
//       </Child>
//     </div>
//   )
// }

// export default Parents


//? We can set default value in default parameters as a propes
import React from 'react'
import Child from './Child.jsx'
const Parents = () => {
    const skills = ["HTML","CSS","JavaScript","Chemistry"]
    const student = {
        course: "MERN Stack Developer",
        city: "Odisha",
        email: "rahul@gmail.com"
    }
    const handleContact = () =>{
        alert("Contacting the sturdent...");
    }
  return (
      <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <Child
      isEnrolled={true}
      skills = {skills}
      student = {student}
      onContact={handleContact}
        heading="Student Profile"
      >
        <p>Hi I am Rahul Good Day</p>
      </Child>
      </main>
  )
}

export default Parents

