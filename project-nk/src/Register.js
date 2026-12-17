// import React, { useState,useEffect } from 'react';
// import axios from 'axios';
// //import './Register.css';
// const Register = () => {
//      const [list, setList] = useState({
//         stud_id:"", Name: "", DOB: "", Gender: "", Email: "", Phone: "", Address: "", Course: "", res: ""
//      });
//      const[userData,setUserData]=useState([])
//     useEffect(()=>{
// axios.get('http://localhost:5000/name').then(res=>setUserData(res.data))
// //localStorage.setList("name",'nandha')
//     },[])
     
// console.log(userData[0])
// //console.log(sessionStorage.getList("name","nandha"))
//      const checkLogin=()=>{
//         if(userData[0].Phone==6383605393){
//             console.log("success")
//         }
//         else{
//             console.log("error pass")
//         }
//      }

//      const[value,setValue]=useState({state:"",city:"",Loc:"",Status:""})
//     const handleChange = (e) => {
//          setList({ ...list, [e.target.name]: e.target.value });
//      };

    
//     const addItem = async () => {
//        const re=await  axios.post("http://localhost:5000/name",list)
//         // .then((res) => console.log(res.data))
//         // .catch((err) => console.log(err));
//      };

//      return (
        
//      <div className='box'>
//              <h1>🎓 ADMISSIONS / REGISTRATION OPEN! 📢</h1>
//              <h1>REGISTRATION FORM</h1>
//              {sessionStorage.getItem("name")}
//              ID:<input type="number" onChange={handleChange} name="stud_id"/><br/>
//              Name : <input onChange={handleChange} name="Name"/>👤<br />
//              DOB : <input onChange={handleChange} name="DOB" />📅<br />      
//              Gender :<input onChange={handleChange} name="Gender" />⚧️<br />
//              Email : <input onChange={handleChange} name="Email" />📧<br />
//              Phone : <input onChange={handleChange} name="Phone" /> 📞<br />
//              Address : <input onChange={handleChange} name="Address" />🏠<br />
//              Course : <input onChange={handleChange} name="Course" />🎓<br />
//              result : <input onChange={handleChange} name="res" />📊<br />
//              state : <input onChange={handleChange} name="state" />🛕<br />
//              city : <input onChange={handleChange} name="city" />🌃<br />
//              Loc : <input onChange={handleChange} name="Loc" />📍<br />
//              Status:<input type="radio" onChange={handleChange} name="Status"/>

//              <button onClick={checkLogin}>POST</button>
//          </div>
//      );
//  };

//  export default Register;




