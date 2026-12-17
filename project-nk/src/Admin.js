import React, { useState } from 'react';
import axios from 'axios';

const Admin = () => {
  const [product, setProduct] = useState({
    prod_id: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    image: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addItem = async () => {
    await axios.post("http://localhost:5000/", product);
    alert("Product Added!");
  };

  return (
    <div className="box">
      <h1>🛒 ADD PRODUCT</h1>

      Product ID : <input type="number" name="prod_id" onChange={handleChange} /><br />
      Name : <input name="name" onChange={handleChange} />📦<br />
      Category : <input name="category" onChange={handleChange} />🏷️<br />
      Price : <input type="number" name="price" onChange={handleChange} />💰<br />
      Stock : <input type="number" name="stock" onChange={handleChange} />📊<br />
      Loc : <input name="Loc" onChange={handleChange} />📍<br />

      <button onClick={addItem}>POST</button>
    </div>
  );
};

export default Admin;



