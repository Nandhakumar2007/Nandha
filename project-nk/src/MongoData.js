import {React,useState} from 'react'
import axios from 'axios'
const MongoData=()=>{
   const[name,setName]=useState({name:"",email:"",password:""})
   
   const handleChange=(e)=>{
    setName({...name,[e.target.name]:e.target.value})
   }
    const addItem=()=>{
       axios.post("http://localhost:5000/name",name)
    

    }
    
    return(
        <>
        name<input onChange={handleChange}name="name"/><br/>
        email<input onChange={handleChange}name="email"/><br/>
        password<input onChange={handleChange}name="password"/><br/>

    
        <button onClick={addItem}>POST</button>
        
        </>
    )
}


export default MongoData;