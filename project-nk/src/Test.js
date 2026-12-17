import React,{useState,useEffect,} from 'react'
import axios from 'axios';
const Test=()=>{
     const[value,setValue]=useState([])
     useEffect(() => {
          axios.get("https://dummyjson.com/c/e2d7-5698-4370-bf7")
               .then((res) => {
                    setValue(res.value); 
               })
     }, []);


     return(
        <>
        <div>
          username:<input placeholder="enter your username"></input><br/>
          password:<input placeholder="enter your password"></input>
          <button>Login</button>
        </div>
        </>

    )
}
export default Test;



