import React, { useState } from "react";
import axios from "axios";
import { Paper, TextField, Button, Typography } from "@mui/material";

const Admin = () => {
  const [product, setProduct] = useState({ prod_id: "", name: "", category: "", price: "", stock: "", Loc: "" });

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const addItem = async () => {
    await axios.post("http://localhost:5000/", product);
    alert("Product Added!");
  };

  return (
    <Paper sx={{ maxWidth: 400, mx: "auto", mt: 4, p: 3 }}>
      <Typography variant="h5">🛒 ADD PRODUCT</Typography>
      <TextField fullWidth margin="dense" label="Product ID" name="prod_id" onChange={handleChange} />
      <TextField fullWidth margin="dense" label="Name 📦" name="name" onChange={handleChange} />
      <TextField fullWidth margin="dense" label="Category 🏷️" name="category" onChange={handleChange} />
      <TextField fullWidth margin="dense" label="Price 💰" name="price" onChange={handleChange} />
      <TextField fullWidth margin="dense" label="Stock 📊" name="stock" onChange={handleChange} />
      <TextField fullWidth margin="dense" label="Loc 📍" name="Loc" onChange={handleChange} />
      <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={addItem}>POST</Button>
    </Paper>
  );
};

export default Admin;
