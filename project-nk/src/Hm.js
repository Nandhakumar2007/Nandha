import React, { useState } from 'react';

function App() {
  const [name, setName] = useState("Nandha");
  const [age, setAge] = useState(19);

  return (
    <center>
      <div style={{ backgroundColor: 'pink', padding: '20px', width: '300px', marginTop: '50px' }}>
        <h1>Student Dashboard</h1>
        <h3>Student Details</h3>

        <p><b>Name:</b> {name}</p>
        <p><b>Age:</b> {age}</p>

         <button onClick={() => setName("Kumar")} 
          style={{ backgroundColor: 'blue', }}>Change Name </button>
        <br/>
        <button onClick={() => setAge(age + 1)} style={{ backgroundColor: 'orange',}}
          >Increase Age</button>
      </div>
    </center>
  );
}

export default App;
