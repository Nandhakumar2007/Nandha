import React, { useEffect, useState } from "react";
import axios from "axios";
import { green } from "@mui/material/colors";
const Dashboard1=()=>{
  const [data, setData]=useState([]);
  const [form, setForm]=useState({expense_id: "",name: "",category: "",price: "",
  });

  const handleChange=(e)=>{
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(()=>{
    axios.get("http://localhost:5000/").
    then((res)=>setData(res.data));
  }, []);

  const list=()=>{
    axios.post("http://localhost:5000/add", {...form,expense_id: Number(form.expense_id),})
      .then((res)=>setData(res.data));
  };

  const detail=()=>{
    axios.put(`http://localhost:5000/update/${form.expense_id}`, form)
      .then((res) => setData(res.data));
  };

  const remove=(id)=>{
    axios.delete(`http://localhost:5000/delete/${id}`)
      .then((res)=>setData(res.data));
  };

  return (
      <div style={{
      border:"2px solid black",width:"600px",margin:"60px auto",padding:"20px",borderRadius: "10px",backgroundColor:"#f0f8ff",}}>
    
      <h1>EXPENSE DASHBOARD</h1>
     <input name="expenseID" placeholder="Enter your ID" onChange={handleChange} /><br /><br/>
     <input name="name" placeholder="Enter Your Name" onChange={handleChange} /><br /><br/>
     <input name="category" placeholder="Choose Category" onChange={handleChange} /><br /><br/>
     <input name="price" placeholder="$0000" onChange={handleChange} /><br /><br/>

     <space> <button className="hii" onClick={list}>Add</button> </space>
     <space> <button className="hello" onClick={list}>Update</button> </space>
      <button  className="bye" onClick={remove}>Delete</button>
  <hr />

      {data.map((i) => (
        <div>
          <p>{i.name}</p>
          <p>Category: {i.category}</p>
          <p>Price: ₹{i.price}</p>
          <button onClick={()=>remove(i.expense_id)}>Delete</button>
        </div>
      ))}

   
    </div>
  );
};

export default Dashboard1;
