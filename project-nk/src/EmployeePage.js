import React from "react";

function EmployeePage() {
  const employee = {
    name: "Priya",
    role: "Frontend Developer",
    salary: 30000,
    skills: ["React", "JavaScript", "CSS"]
  };

  return (
  <EmployeePage employee={employee} />
  )
}

export default EmployeePage;



















// import EmployeeCard from "./EmployeeCard";

// function EmployeePage({ employee }) {
//   return (
//     <div>
//       <h2>employee Details</h2>
//       <p>Name: {employee.name}</p>
//       <p>Role: {employee.role}</p>
//       <p>Salary: ₹{employee.salary}</p>
//       </div>
//   )
// }

// export default EmployeePage;
