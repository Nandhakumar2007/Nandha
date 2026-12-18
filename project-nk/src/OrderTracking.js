// import {React,useEffect,useState} from 'react'
// import axios from 'axios'
// const OrderTracking=()=>{
//     const[orders,setOrders]=useState([]);
//     const[search,setSearch]=useState("");

//     useEffect(()=>{
//         axios.get("http://localhost:5000/")
//             .then((res)=>{setOrders(res.data)})
//         },[])
//         console.log(orders)
        
//         const posting=()=>{
//             axios.post("http://localhost:5000/contact",
//             {
//                 "name":"nandha",
//                 "class":"12th"
//             })
//         }
//         const filteredValue=orders.filter((item)=>item.orderID.toString().includes(search))
    
//     return(
//         <>
//         <input onChange={(e)=>setSearch(e.target.value)}/>
//         {search}
//        {filteredValue.map((i)=>{
//         return(
//  <>
//                     <p>{i.orderprice}</p>
//                     <p>{i.orderLoc}</p>
//                     <p>{i.orderStatus}</p>


//                     </>
//         )
//        })}
       
//      <button onClick={posting}>Click</button> 
        
//         </>
//     )
// }

        
    
// export default OrderTracking;






// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./OrderTracking.css";

// const OrderTracking = () => {
//   const [orders, setOrders] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/")
//       .then((res) => setOrders(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   const filteredValue = orders.filter((item) =>
//     item.orderID.toString().includes(search)
//   );

//   const getCurrent = (status = "") => {
//     const s = status.toLowerCase();
//     if (s.includes("deliver")) return 3;
//     if (s.includes("ship")) return 2;
//     if (s.includes("transit")) return 1;
//     return 0;
//   };

//   return (
//     <div className="wrap">
//       <h1 className="title">Track your order</h1>
//       <input
//         className="search"
//         placeholder="Enter order ID (example: 101)"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       {filteredValue.length === 0 && (
//         <p className="empty">No order found. Check the order ID and try again.</p>
//       )}

//       {filteredValue.map((i) => {
//         const steps = [
//           { title: "Order placed", text: `${i.orderLoc} · ${i.orderDate}, ${i.OrderTime}` },
//           { title: "In transit", text: `${i.orderTransitLOc} · ${i.orderTransitDate}, ${i.orderTransitTime}` },
//           { title: "Shipped", text: `${i.orderShipmentLoc} · ${i.orderShipedDate}, ${i.orderShipedTime}` },
//           { title: "Delivered", text: `${i.orderLoc} · ${i.orderDeliveredDate}, ${i.orderDeliveredTime}` },
//         ];
//         const current = getCurrent(i.orderStatus);

//         return (
//           <div className="order" key={i.orderID}>
//             <div className="hero">
//               <div className="product-img">{i.orderProductImg}</div>
//               <div>
//                 <h2>{i.orderProduct}</h2>
//                 <p>Order #{i.orderID}</p>
//                 <span className="badge">{i.orderStatus}</span>
//               </div>
//             </div>

//             <div className="card">
//               <h3>Order details</h3>
//               <div className="grid">
//                 <div><small>Customer</small><strong>{i.ordername}</strong></div>
//                 <div><small>Contact</small><strong>{i.ordercontact}</strong></div>
//                 <div><small>Location</small><strong>{i.orderLoc}</strong></div>
//                 <div><small>Amount</small><strong>₹{i.orderprice}</strong></div>
//                 <div><small>Payment</small><strong>{i.orderPay}</strong></div>
//               </div>
//             </div>

//             <div className="card">
//               <h3>Tracking</h3>
//               <ul className="timeline">
//                 {steps.map((step, index) => (
//                   <li
//                     key={step.title}
//                     className={
//                       "step " +
//                       (index < current ? "done" : index === current ? "current" : "")
//                     }
//                   >
//                     <div className="dot">{index < current ? "✓" : index + 1}</div>
//                     <div>
//                       <h4>{step.title}</h4>
//                       <p>{step.text}</p>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default OrderTracking;



import React, { useState, useEffect } from "react";
import axios from "axios";
import { Paper, TextField, Typography, Card, CardContent } from "@mui/material";

const sampleOrders = [
  { id: 1, prod_id: 101, name: "Samsung Galaxy M14", category: "Mobiles", price: 12999, stock: 15, Loc: "Chennai", status: "Delivered" },
  { id: 2, prod_id: 102, name: "boAt Rockerz 450", category: "Electronics", price: 1499, stock: 30, Loc: "Erode", status: "Shipped" },
  { id: 3, prod_id: 103, name: "HP Pavilion Laptop", category: "Laptops", price: 54999, stock: 8, Loc: "Coimbatore", status: "Out for Delivery" },
  { id: 4, prod_id: 104, name: "Nike Running Shoes", category: "Fashion", price: 2999, stock: 20, Loc: "Salem", status: "Processing" },
  { id: 5, prod_id: 105, name: "Noise Smart Watch", category: "Accessories", price: 1999, stock: 25, Loc: "Madurai", status: "Shipped" }
];

const OrderTracking = () => {
  const [orders, setOrders] = useState(sampleOrders);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/")
      .then((res) => {
        if (res.data.length > 0) {
          setOrders([...sampleOrders, ...res.data]);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const result = orders.filter((i) =>
    i.prod_id?.toString().includes(search.trim())
  );

  return (
    <Paper sx={{ maxWidth: 450, mx: "auto", mt: 4, p: 3 }}>
      <Typography variant="h5" gutterBottom>🚚 TRACK ORDER</Typography>

      <TextField
        fullWidth
        label="Enter Order ID (101 - 105)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search !== "" && result.length === 0 && (
        <Typography sx={{ mt: 2 }}>No order found!</Typography>
      )}

      {search !== "" &&
        result.map((i) => (
          <Card key={i.id || i.prod_id} sx={{ mt: 2, bgcolor: "#f9f9f9" }}>
            <CardContent>
              <Typography variant="h6">📦 {i.name} (ID #{i.prod_id})</Typography>
              <Typography>Category : {i.category}</Typography>
              <Typography>Price : ₹{i.price}</Typography>
              <Typography>Stock : {i.stock}</Typography>
              <Typography>Location : {i.Loc}</Typography>
              <Typography fontWeight="bold" color="primary">
                Status : {i.status || "Order Placed"}
              </Typography>
            </CardContent>
          </Card>
        ))}
    </Paper>
  );
};

export default OrderTracking;
