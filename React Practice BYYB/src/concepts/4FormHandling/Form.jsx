
//? 3 Simple form
// import React from 'react'
// import { useState } from 'react'

// const Form = () => {
//     const [name, setName] = useState("")
//     const [email, setEmail] = useState("")

//     const handleSubmit = (e) => {
//         e.preventDefault()
//         console.log(`Name : ${name}`)
//         console.log(`Email : ${email}`)
//     }
//     return (
//         <form action="" onSubmit={handleSubmit}>
//             <h2>React Form Example</h2>

//             <label htmlFor="name">Name :</label>
//             <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />
//             <br />

//             <label htmlFor="email">Email :</label>
//             <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)} />

//             <br />
//             <button type='submit'>Submit</button>

//         </form>
//     )
// }

// export default Form


//? 2 Now we will do multyinputform

// import React from 'react' // Imports React to support JSX.
// import { useState } from 'react' // Imports useState to store form data.

// const Form = () => {
//     // Stores all input values in one state object.
//     const [formData, setFormData] = useState({
//         name: "", // Initial value for name.
//         email: "", // Initial value for email.
//         age: "" // Initial value for age.
//     })

//     // Runs when the user submits the form.
//     const handleSubmit = (e) => {
//         e.preventDefault() // Stops the page from reloading.
//         console.log(formData) // Prints the form data in the console.

//     }

//     // Runs whenever you type in any input box.
//     const handleChange = (e) => {
//         console.log(e) // Logs the event object for debugging.
//         const { name, value } = e.target; // Gets the input's name and current value when user tipes.
//         setFormData((prev) => ({ // Receives the previous state object.
//             ...prev, // Keeps the other field values unchanged.
//             [name]: value // Updates only the field you typed in.
//         }))
//     }
//     return (
//         // Connects form submission to handleSubmit.
//         <form action="" onSubmit={handleSubmit}>

//             {/* htmlFor connects this label to id="name". */}
//             <label htmlFor="name">Name :</label>
//             <input
//                 id='name' // Links this input to its label.
//                 name='name' // Matches the "name" key in formData.
//                 type="text" // Sets this box as plain text.
//                 value={formData.name} // Shows the current name from state.
//                 placeholder='Enter Name' // Shows hint text when empty.
//                 onChange={handleChange} // Updates state as you type.
//             />
//             <br />

//             {/* htmlFor connects this label to id="email". */}
//             <label htmlFor="email">Email :</label>
//             <input
//                 id='email' // Links this input to its label.
//                 name="email" // Matches the "email" key in formData.
//                 type="email" // Checks for a valid email format.
//                 value={formData.email} // Shows the current email from state.
//                 placeholder='Enter Email' // Shows hint text when empty.
//                 onChange={handleChange} // Updates state as you type.
//             />
//             <br />

//             {/* htmlFor connects this label to id="age". */}
//             <label htmlFor="age">Age :</label>
//             <input
//                 id='age' // Links this input to its label.
//                 name='age' // Matches the "age" key in formData.
//                 type="number" // Allows numbers in this input box.
//                 value={formData.age} // Shows the current age from state.
//                 placeholder='Enter Age' // Shows hint text when empty.
//                 onChange={handleChange} // Updates state as you type.
//             />


//             <br />
//             {/* Submits the form and triggers handleSubmit. */}
//             <button type='submit'>Submit</button>
//         </form>
//     )
// }

// export default Form // Exports Form so App.jsx can use it.


//? 3 There are other types inside a form too, like for example there is a checkbox, there is a radio button, there is a select box. How can we get their values?

// import React from 'react' // Imports React to support JSX.
// import { useState } from 'react' // Imports useState to store form data.

// const Form = () => {
//     // Stores radio, select, and checkbox values in one state object.
//     const [formData, setFormData] = useState({
//         gender: "", // Stores the selected radio value.
//         country: "India", // Sets "India" as the default country.
//         agree: false // Stores true or false for the checkbox.
//     })

//     // Runs when the user submits the form.
//     const handleSubmit = (e) => {
//         e.preventDefault() // Stops the page from reloading.
//         console.log(formData) // Prints the form data in the console.
//     }

//     // Runs when any radio, select, or checkbox changes.
//     const handleChange = (e) => {
//         // Pulls 4 properties from the input that changed (e.target):
//         // name = which field ("gender", "country", "agree")
//         // type = input kind ("radio", "select-one", "checkbox")
//         // value = chosen text (used for radio and select)
//         // checked = true or false (used for checkbox)
//         const { name, type, value, checked } = e.target;
//         setFormData((prev) => ({ // Updates state using the previous object.
//             ...prev, // Keeps the other field values unchanged.
//             [name]: type === "checkbox" ? checked : value // Uses checked for checkboxes, or value for others.
//         }))

//     }
//     return (
//         // Connects form submission to handleSubmit.
//         <form onSubmit={handleSubmit}>
//             <h2>Form with checkbox, Radio & select</h2>

//             {/* Links this label to id="male". */}
//             <label htmlFor="male">
//                 <input
//                     id="male" // Unique ID matching label's htmlFor.
//                     type="radio" // Makes this a radio button.
//                     name="gender" // Groups both radios so only one can be picked.
//                     value="Male" // Value saved in state when selected.
//                     checked={formData.gender === "Male"} // Checks this button when state is "Male".
//                     onChange={handleChange} // Updates state when selected.
//                 />
//                 Male
//             </label>

//             {/* Links this label to id="female". */}
//             <label htmlFor="female">
//                 <input
//                     id="female" // Unique ID matching label's htmlFor.
//                     type="radio" // Makes this a radio button.
//                     name="gender" // Same name groups it with the Male radio.
//                     value="Female" // Value saved in state when selected.
//                     checked={formData.gender === "Female"} // Checks this button when state is "Female".
//                     onChange={handleChange} // Updates state when selected.
//                 />
//                 Female
//             </label>
//             <br />

//             {/* Links this label to id="country". */}
//             <label htmlFor="country">
//                 Country:
//                 <select
//                     id="country" // Unique ID matching label's htmlFor.
//                     name="country" // Matches the "country" key in formData.
//                     value={formData.country} // Controls which option is selected.
//                     onChange={handleChange} // Updates state when you pick a country.
//                 >
//                     {/* Each option provides a value saved when chosen. */}
//                     <option value="India">India</option>
//                     <option value="USA">USA</option>
//                     <option value="UK">UK</option>
//                 </select>
//             </label>
//             <br />

//             {/* Links this label to id="agree". */}
//             <label htmlFor="agree">
//                 <input
//                     id="agree" // Unique ID matching label's htmlFor.
//                     type="checkbox" // Makes this a tickable checkbox.
//                     name="agree" // Matches the "agree" key in formData.
//                     checked={formData.agree} // Controls if the box is ticked (true/false).
//                     onChange={handleChange} // Toggles state between true and false.
//                 />
//                 I agree to terms and conditions
//             </label>
//             <br />

//             {/* Submits the form and triggers handleSubmit. */}
//             <button type="submit">Submit</button>
//         </form>
//     )
// }

// export default Form // Exports Form so App.jsx can use it.


//? Now we will do with uncontroll form
// import React from 'react'
// import { useRef } from 'react'

// const Form = () => {
//     const nameRef = useRef()
//     const emailRef = useRef()

//     const handleSubmit = (e) => {
//         e.preventDefault()
//         console.log(`Name : ${nameRef.current.value}`)
//         console.log(`Email : ${emailRef.current.value}`)
//     }
//     return (
//         <form action="" onSubmit={handleSubmit}>
//             <h2>Uncontrolled Form</h2>

//             <label htmlFor="name">Name :</label>
//             <input
//                 type="text"
//                 ref={nameRef}
//                 placeholder='Name'

//             />
//             <br />

//             <label htmlFor="email">Email :</label>
//             <input
//                 type="email"
//                 ref={emailRef}
//                 placeholder='Email' />

//             <br />
//             <button type='submit'>Submit</button>

//         </form>
//     )
// }

// export default Form

//? Validation form
import React from 'react'
import { useState } from 'react'

const Form = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!name || !email) {
            setError("Please fill all Fields!");
        } else {
            setError("")
            console.log("Form submission : ", { name, email });
            alert("Form Submitted Successfully!")
        }
    }
    return (
        <form action="" onSubmit={handleSubmit}>
            <h2>Basic Validation Form</h2>

            <label htmlFor="name">Name :</label>
            <input
                type="text"
                value={name}
                placeholder='Name'
                onChange={(e) => setName(e.target.value)}
            />
            <br />

            <label htmlFor="email">Email :</label>
            <input
                type="email"
                value={email}
                placeholder='email'
                onChange={(e) => setEmail(e.target.value)} />

            <br />

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button type='submit'>Submit</button>

        </form>
    )
}

export default Form