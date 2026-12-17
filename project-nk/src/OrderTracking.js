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

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  const result = orders.filter((i) =>
    i.prod_id?.toString().includes(search.trim())
  );

  return (
    <div className="box">
      <h1>🚚 TRACK ORDER</h1>

      Order ID :{" "}
      <input
        placeholder="Enter Order ID (e.g. 101)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search !== "" && result.length === 0 && <p>No order found!</p>}

      {search !== "" &&
        result.map((i) => (
          <div key={i.id} style={{ border: "1px solid black", padding: "10px", marginTop: "15px" }}>
            <h3>📦 {i.name} (ID #{i.prod_id})</h3>
            <p>Category : {i.category}</p>
            <p>Price : ₹{i.price}</p>
            <p>Stock : {i.stock}</p>
            <p>Location : {i.Loc}</p>
            <p><strong>Status : {i.status}</strong></p>
          </div>
        ))}
    </div>
  );
};

export default OrderTracking;
