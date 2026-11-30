/* 
? 1. What is Conditional Rendering ?
todo . A Technique where the React Component Returns different HTML or Component based on a specific condition.
todo . It is a process of displaying different user interface(UI) Components or element depend on whether specific condition is true or false

? 2. Why do we use Conditional Rendering?

! 1. Show different content to different users.
! 2. Display login/logout buttons.
! 3. Show loading messages.
! 4. Display error messages.
! 5. Show or hide components based on conditions.

*/

//? 3. Different Ways to Use Conditional Rendering

// ! Method 1: Using if-else Statements
//  import React from 'react'
//  const Conditional = () => {
//   const isLoggenIn = true

//   if(isLoggenIn){
//     return <h1>Welcome Users!</h1>
//   } else{
//     return <h1>Plice Login</h1>
//   }

//  }
//  export default Conditional

// todo Insted of writing return twice store the HTML in a Variable
// import React from "react";
// const Conditional = () => {
//   const isLoggenIn = true;
//   let message;

//   if (isLoggenIn) {
//     message = <h1>Welcome Users!</h1>;
//   } else {
//     message = <h1>Plice Login</h1>;
//   }

//   return <div>{message}</div>;
// };
// export default Conditional;

// ! Method 2: Using Ternary Operator

// import React from 'react'

// const Conditional = () => {
//   const isLoggenIn = true
//   return (
//     <div>
//       {isLoggenIn ? <h1>welcome User !</h1>:<h1>plice login !</h1>}
//     </div>
//   )
// }

// export default Conditional

//? We can Conditionally apply tallwin CSS class to show/hide elements using the ternary operater .
// import React from 'react'

// const Conditional = () => {
//   const isVisible = false
//   return (
//     <div>
//       <h1 className={isVisible ? "block" : "hidden" }>Conditional Rendering</h1>
//       <p>Lorem ipsum dolor sit amet.</p>
//     </div>
//   )
// }

// export default Conditional

// ! Method 3: Using Logical AND (&&) Operator

// import React from 'react'

// const Conditional = () => {
//   const isLoggedIn = true
//   return (
//     <div>
//       {isLoggedIn && <h1>Welcome Back!</h1>}
//     </div>
//   )
// }

// export default Conditional

// Out put Welcome Back!

//? Method 4: Using Switch Statements
// import React from 'react'

// const Conditional = () => {

//   const status = "error";
//   let message
//   switch (status){
//     case "loading":
//       message = <h1>Loading...</h1>;
//       break;

//     case "success":
//       message = <h1>Data Loaded Successfully!</h1>;
//       break;

//     case "error":
//       message = <h1>Error Occurred!</h1>;
//       break;

//     default:
//       message = null;
//   }
//   return (
//     <div>
//       {message}
//     </div>
//   )
// }

// export default Conditional

//? Method 5: Rendering Different Components
// import React from 'react'
// import User from './Component/User.jsx'
// import Admin from './Component/Admin.jsx'
// import Manager from './Component/Manager.jsx'
// const Conditional = () => {
//   const role = "Admin"
//   return (
//     <div>
//       {
//         role === "User" ? <User /> : role === "Manager" ? <Manager /> : <Admin />
//       }
//     </div>
//   )
// }

// export default Conditional
