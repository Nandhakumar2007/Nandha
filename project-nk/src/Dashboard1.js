import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard1 = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  // 'orderprice' illana 'price' field-ayum eduthu total podum
  const totalSales = orders.reduce(
    (sum, i) => sum + Number(i.orderprice || i.price || 0),
    0
  );

  const delivered = orders.filter((i) =>
    i.orderStatus?.toLowerCase().includes("deliver")
  ).length;

  return (
    <div className="box">
      <h1>📊 DASHBOARD</h1>
      <p>Total Products : {orders.length}</p>
      <p>Total Orders : {orders.length}</p>
      <p>Delivered Orders : {delivered}</p>
      <p>Total Sales : ₹{totalSales}</p>
    </div>
  );
};

export default Dashboard1;
