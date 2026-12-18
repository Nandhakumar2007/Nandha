// // import Stack from '@mui/material/Stack';
// // import StudentCard from './StudentCard';
// // import StudentList from './StudentList';
// // import axios from 'axios'
// // const App = () => {
// //   const[data,setData]=useState([])
// //   const[students, setStudents] = useState([
// //     {
// //       name: "nandha",
// //       age: 20,
// //       skills: ["HTML", "CSS"],
// //       address: { city:"Attur" }
// //     }
// //   ]);
  
  
// //   const [input, setInput] = useState('');
// //   const [age, setAge] = useState('');
// //   useEffect(()=>{
// //     axios.get("https://jsonplaceholder.typicode.com/users")
// //         .then((res)=>setData(res.data))

// //   })
// //   const submitForm = (e) => {
// //     e.preventDefault();

// //   return (
// //   <>
// //   <form>
// //             <h3>Welcome!!</h3>
// //             <input type='text' placeholder='Name' required/>
// //             <input type='age' placeholder='Age'required/>

// //             <button>Sign Up</button>
             
// //         </form>
// //   {/* <h1>Student Dashboard</h1>
// //   <form onSubmit={submitForm}>
// //         <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}placeholder="Name"/>
// //         <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" />
// //         <button type="submit">Add</button>
// //       </form> */}
// //    <StudentList/>
// //    <StudentCard/>
   
// //     </>
    
// //   )
// // }
// //  }

// // export default App;

import React, { useState } from "react";
import Dashboard1 from "./Dashboard1";
import './App.css'

function App() {
  return(
    <>
    <Dashboard1/>
    </>
//   const [page, setPage] = useState("admin");

//   return (
//     <Box sx={{ bgcolor: "#f1f3f6", minHeight: "100vh" }}>
//       {/* Flipkart Style Blue Header */}
//       <AppBar position="sticky" sx={{ bgcolor: "#2874f0" }}>
//         <Toolbar>
//           <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
// import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
// import StorefrontIcon from "@mui/icons-material/Storefront";
// import Admin from "./Admin";
// import OrderTracking from "./OrderTracking";
// import Dashboard1 from './Dashboard1'
// im/             <StorefrontIcon sx={{ verticalAlign: "middle", mr: 1 }} />
//             My E-Commerce
//           </Typography>

//           <Button color="inherit" onClick={() => setPage("admin")}>
//             Admin
//           </Button>
//           <Button color="inherit" onClick={() => setPage("tracking")}>
//             Track Order
//           </Button>
//           <button color="inherit" onClick={()=> setPage("board")}>
//             Dashboard1
//           </button>
//         </Toolbar>
//       </AppBar>

//       {/* Switch Pages */}
//       {page === "admin" && <Admin />}
//       {page === "tracking" && <OrderTracking />}
//       {page=="board"&&<Dashboard1/>}
//     </Box>
  );
}



export default App;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Stepper, Step, StepLabel } from "@mui/material";

// const steps = ["Confirmed", "In Transit", "Out for Delivery", "Delivered"];

// function App() {
//   const [orders, setOrders] = useState([]);
//   const [searchId, setSearchId] = useState("");
//   const [form, setForm] = useState({
//     orderId: "",
//     orderLoc: "",
//     orderStatus: "confirmed",
//     orderPay: "online",
//     orderContact: "",
//   });

//   useEffect(() => {
//     axios.get("http://localhost:8000/orders").then((res) => {
//       setOrders(res.data.data || []);
//     });
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     axios.post("http://localhost:8000/orders", form).then((res) => {
//       setOrders([...orders, res.data]);
//       setSearchId(res.data.orderId);
//       setForm({ orderId: "", orderLoc: "", orderStatus: "confirmed", orderPay: "online", orderContact: "" });
//     });
//   };

//   const order = orders.find((o) => o.orderId === searchId.trim());
//   const stepIndex = order ? steps.findIndex((s) => s.toLowerCase() === order.orderStatus.trim().toLowerCase()) : 0;

//   return (
//     <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
//       <h2>Order Tracking</h2>
//       <input
//         placeholder="Enter Order ID"
//         value={searchId}
//         onChange={(e) => setSearchId(e.target.value)}
//         style={{ width: "100%", padding: "8px", marginBottom: "20px" }}
//       />

//       {order && (
//         <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
//           <p><b>Order ID:</b> {order.orderId}</p>
//           <p><b>Location:</b> {order.orderLoc}</p>
//           <p><b>Status:</b> {order.orderStatus}</p>
//           <p><b>Payment:</b> {order.orderPay}</p>
//           <p><b>Contact:</b> {order.orderContact}</p>
//           <Stepper activeStep={stepIndex === -1 ? 0 : stepIndex} alternativeLabel>
//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel>{label}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>
//         </div>
//       )}

//       <h3>Add Order</h3>
//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
//         <input name="orderId" placeholder="Order ID" value={form.orderId} onChange={handleChange} required />
//         <input name="orderLoc" placeholder="Location" value={form.orderLoc} onChange={handleChange} required />
//         <select name="orderStatus" value={form.orderStatus} onChange={handleChange}>
//           <option value="confirmed">Confirmed</option>
//           <option value="in transit">In Transit</option>
//           <option value="out for delivery">Out for Delivery</option>
//           <option value="delivered">Delivered</option>
//         </select>
//         <input name="orderPay" placeholder="Payment" value={form.orderPay} onChange={handleChange} required />
//         <input name="orderContact" placeholder="Contact" value={form.orderContact} onChange={handleChange} required />
//         <button type="submit">Add Order</button>
//       </form>
//     </div>
//   );
// }

// export default App;