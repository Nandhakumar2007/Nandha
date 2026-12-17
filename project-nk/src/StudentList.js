import React from 'react';
import StudentCard from './StudentCard';
function StudentList({students}) {
  return (
    <div>
      <h2>Student Details</h2>
      <div>
        {students.map((student) => (
          <StudentCard
            name={student.name}
            age={student.age}
            skills={student.skills}
            address={student.address}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
