import Chip from '@mui/material/Chip';
import { useEffect, useState } from 'react';
import axios from 'axios'
export default function BasicChips() {
    const [value, setvalue] = useState([])
    const [search, setsearch] = useState("")
    function tracker(event) {
        setsearch(event.target.value);
    }
    useEffect(() => {
        axios.get("http://localhost:8000z")
            .then((res) => setvalue(res.data))
    }, [])
    
    return (
        <div>
            {value
                .filter((item) => item.orderID.toString().includes(search))
                .map((pass) => (
                    <>
                        {pass.orderID}<br/>
                        {pass.orderLoc}<br/>
                        {pass.orderStatus}<br/>
                        {pass.orderPay}<br/>
                        {pass.oredePrice}<br/>
                        {pass.orderName}<br/>
                        {pass.orderContact}<br/>
                    <Chip style={
                pass.orderID > 0 || pass.orderID === "conform" ||pass.orderID === "shipped" || pass.orderID === "out of delivery" || pass.orderID == "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID> 24 || pass.orderID === "shipped" || pass.orderID === "out of delivery" || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID > 49 || pass.orderID === "out of delivery" || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID > 99 || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />                    
                    </>
                ))}
            <input onChange={tracker} /><br />
            <br />
        </div>
    );
}
























































// import Chip from '@mui/material/Chip';
// import Stack from '@mui/material/Stack';
// import React, { useState,useEffect } from 'react';
// import "./App.css";
// import axios from "axios";

// function App() {
//   const [value,setvalue]=useState([]);
//   const [search,setsearch]=useState("");
//     useEffect(() => {
//       axios.get("http://localhost:5000/daa")
//            .then((res) => {
//             setvalue(res.data)
//            console.log(res.data);
//     })}, []);
//   // function tracker(event){
//   //   setvalue(event.target.value)
//   // }
//   function tracker(event){
//     setsearch(event.target.value)

//   }
//   return(
//     <div>
      
//     <input onChange={tracker}/>
//     {search.length&& 
//     value
//     .filter((item)=>item.orderID.toString().includes(search))
//     .map((i)=>{
//       return(
//       <>
//          {i.orderID}
//          {i.orderLoc}
//          {i.orderStatus}
//          {i.orderPay}
//          {i.orderprice}
//          {i.ordername}
//          {i.ordercontact}
//         </>)
//       })
//     }
//     <br></br>
//       <input onChange={tracker} type='text'/>
//       {value}
//       <Chip style={value=="conformed" || value=="in transit" || value=="out of delivery" || value=="delivery"? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value=="in transit" || value=="out of delivery" || value=="delivery"? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value=="out of delivery" || value=="delivery"? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value=="delivery"? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <input onChange={tracker} type='range' min={0} max={100}/>
//       {value}
//       <Chip style={value>0 ? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value>25 ? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value>50 ? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
//       <Chip style={value>75 ? {width:'100px',background:'green',hight:'20px'}:{width:'100px',background:'white',hight:'20px'}}/>
       

//     </div>
//     )
  
//   }
  
//   export default App;



