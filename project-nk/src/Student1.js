import React from 'react'
function Student1(){
    const student = {
    name: "Arun",
    department: "MERN Stack"
  };
  console.log(student)
  return (
    <div>
      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>Department: {student.department}</p>
    </div>
  );
}

export default Student1;