

// import React from 'react'
// const Child = (props) => {
//     console.log(props)
//     const {name,age,isEnrolled,skills,student,onContact,heading,children} = props
//   return (
//     <div>
//         {heading}
//       <h1>Name : {name}</h1>
//       <p>age : {age}</p>
//       <p>Enrolled: {isEnrolled ? "Yes" : "No"}</p>

//       <h4>Skill : </h4>
//       <ul>
//         {skills.map((skill,index) =>(
//            <li key={index}>{skill}</li> 
//         ))}
//       </ul>

//       <h4>Student Details</h4>
//       <p>Course: {student.course}</p>
//       <p>City: {student.city}</p>
//       <p>Email: {student.email}</p>

//       <button onClick={onContact}>Contact Student</button>
//       {children}
//     </div>
//   )
// }

// export default Child


//? We can set default value in default parameters as a propes

import React from 'react'
const Child = (props) => {
    console.log(props)
    const {name = "Not Define",age = "MT",isEnrolled,skills ="Not Define",student,onContact,heading,children} = props
  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
      <div className="mb-5 border-b border-slate-200 pb-4">
        <div className="text-2xl font-bold text-slate-800">{heading}</div>
      </div>

      <div className="space-y-2 text-slate-700">
        <h1 className="text-xl font-semibold text-slate-900">
          Name: {name}
        </h1>
        <p>Age: {age}</p>
        <p>
          Enrolled:
          <span className={isEnrolled ? "ml-2 rounded-full bg-green-100 px-3 py-1 font-medium text-green-700" : "ml-2 rounded-full bg-red-100 px-3 py-1 font-medium text-red-700"}>
            {isEnrolled ? "Yes" : "No"}
          </span>
        </p>
      </div>

      <h4 className="mt-5 mb-2 font-semibold text-slate-900">Skills</h4>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill,index) =>(
          <li
            key={index}
            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
          >
            {skill}
          </li>
        ))}
      </ul>

      <h4 className="mt-5 mb-2 font-semibold text-slate-900">Student Details</h4>
      <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm text-slate-700">
        <p><span className="font-medium text-slate-900">Course:</span> {student.course}</p>
        <p><span className="font-medium text-slate-900">City:</span> {student.city}</p>
        <p><span className="font-medium text-slate-900">Email:</span> {student.email}</p>
      </div>

      <button
        type="button"
        onClick={onContact}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 active:scale-[0.99]"
      >
        Contact Student
      </button>

      <div className="mt-4 text-center text-sm italic text-slate-600">
        {children}
      </div>
    </div>
  )
}

export default Child


