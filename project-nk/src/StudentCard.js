import React, { useState } from 'react';


function StudentCard({name,age,skills,address}) {
  const [show,setShow] =useState(false);

  return (
<div>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      
      <button onClick={() => setShow(!show)}>
        {show?'Hide Details':'Show Details'}
      </button>

      {show && (
         <div style={{ background:'purple', padding:'5px'}}>
          <p>Skills: {skills}</p>
          <p>Address:{address.city}</p>
        </div>
      )}
    </div>
  );
}

export default StudentCard;






































// import {React,useState} from 'react'

// const StudentCard = () => {
//     const[detail,setDetail]=useState(true)

    
//   return (
//     <div clsssName="hi">
//     <h1>email</h1>
//     <p>age:{age}</p>

//       <button onClick={() => setDetail(!detail)}>
//          {detail ? "Hide Details" : "Show Details"}
//        </button>

//         {detailetails && (
//         <div>
//            <p>Skills:{skills}</p>
//           <p>Address: {address.street},{address.city}</p>
//     </div>
 
//         )
//     }
//     </div>
// )}

// export default StudentCard;




















