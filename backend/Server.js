
// const express = require("express");
// const cors = require("cors");
// const app = express();
// require("dotenv").config();
// const PORT=process.env.PORT;

// app.use(cors());
// app.listen(PORT)
// app.get('/',(req,res)=>{
//     res.json([
//   {
//     orderID: 1,
//     ordername: "Nandha",
//     ordercontact: "6383605393",
//     orderLoc: "Attur",
//     orderprice: 1500,
//     orderPay: "UPI",
//     orderStatus: "conformed"
//   },
//   {
//     orderID: 2,
//     ordername: "Guru",
//     ordercontact: "9123456780",
//     orderLoc: "Salem",
//     orderprice: 2400,
//     orderPay: "COD",
//     orderStatus: "in transit"
//   }
// ])
// }) 

































// const express=require('express'); //express for intermediate
// const cors=require('cors');     //import  
// const mongoose=require('mongoose'); //store variable
// require('dotenv').config();  //use
// const dns=require('dns');
//  dns.setServers(['8.8.8.8','1.1.1.1'])
// //setting port const PORT=process.env.port;
//  const app = express();
//  const PORT=process.env.PORT
//  app.listen(PORT)
// app.use(cors())
// give req to get response
// app.get('/',(req,res)=>{
//      res.send([{
  
//     "orderID": 101,
//     "ordername": "Arun Kumar",
//     "ordercontact": "9876543210",
//     "orderLoc": "Chennai",
//     "orderprice": 85500,
//     "orderPay": "UPI",
//     "orderStatus": "conformed",
//     "orderDate":"12/07/2026",
//      "OrderTime":"12:14:13",
//     "orderProduct":"Laptop",
//     "orderDeliveredTime":"15:08:43",
//     "orderDeliveredDate":"13/10/2026",
//     "orderShipedDate":"13/10/2026",
//     "orderShipedTime":"04:10:52",
//     "orderShipmentLoc":"London",
//     "orderTransitDate":"10/08/2026",
//     "orderTransitTime":"06:06:44",
//     "orderTransitLOc":"Bangalore",
//     "orderProductImg":"💻",
// },
//   {
//      "orderID": 102,
//     "ordername": "SanjayKumar",
//     "ordercontact": "9876543210",
//     "orderLoc": "Salem",
//     "orderprice": 65000,
//     "orderPay": "credit card",
//     "orderStatus": "out of delivery",
//     "orderDate":"16/07/2026",
//     "OrderTime":"12:14:13",
//     "orderProduct":"Laptop",
//     "orderDeliveredTime":"15:08:43",
//     "orderDeliveredDate":"13/10/2026",
//     "orderShipedDate":"13/10/2026",
//     "orderShipedTime":"04:10:52",
//     "orderShipmentLoc":"London",
//     "orderTransitDate":"10/08/2026",
//     "orderTransitTime":"06:06:44",
//     "orderTransitLOc":"Bangalore",
//     "orderProductImg":"💻",
//   },
//   {
//     "orderID": 103,
//     "ordername": "SelvaKumar",
//     "ordercontact": "9876543210",
//     "orderLoc": "Mettur",
//     "orderprice": 75000,
//     "orderPay": "UPI",
//     "orderStatus": "conformed",
//     "orderDate":"12/07/2026",
//     "OrderTime":"12:14:13",
//     "orderProduct":"Laptop",
//     "orderDeliveredTime":"15:08:43",
//     "orderDeliveredDate":"13/10/2026",
//     "orderShipedDate":"13/10/2026",
//     "orderShipedTime":"04:10:52",
//     "orderShipmentLoc":"London",
//     "orderTransitDate":"10/08/2026",
//     "orderTransitTime":"06:06:44",
//     "orderTransitLOc":"Bangalore",
//     "orderProductImg":"💻",
//   }
//    ]  )



// app.use(express.json());
// app.post('/contact',(req,res)=>{
//     console.log(req.body)
// })

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("MONGO DB IS CONNECTED"))
// .catch((err)=>console.log("ERROR CONNECTING",err))

// app.post('/add',(req,res)=>{
//   console.log(req.body)
// })

// app.use(express.json())

// const userSchema=new mongoose.Schema({
//   stud_id:{
//     type:Number,
//     required:false
//   },
//  Name:{type: String, default:"name"},
//  DOB:{type: String, lowercase: false},
//   Brand:String,
//   Model:String,
  // id:Number,
  //  name:String,
  //  city:String,
  //     state:String,
//   state:String,
//   city:String,
//   Loc:String,
//   Status:Boolean
//}) 
// const Product=mongoose.model("Product",userSchema)
// app.post('/addDetail',async(req,res)=>{
//   const user=await ProductList.create(req.body)
//   console.log(req.body)
// })

// app.get('/addDetail',async(req,res)=>{
//   const users=await ProductList.findOne({id:req.params.id})
//   res.send(users)
// })
  


  // const productSchema=new mongoose.Schema({
  // name: String,
  // dob: Date,
  // gender: String,
  // email: String,
  // phone: String,
  // address: String,
  // course: String,
  // result: Number, 
  // state: String,
  // city: String,
  // loc: String,
  // status: Boolean
  
//   id: Number,     
//  name: String,
//   city: String,
//   state: String

// })
//   const product=mongoose.model("product",productSchema)
//   app.post('/addDetail',async(req,res)=>{
//     console.log(req.body)
//     const post=await product.create(req.body)


//   })
//    app.get('/addDetail',async(req,res)=>{
//     const prod=await product.find()
//     res.send(prod)
//    })
//    app.get('/addDetail',async(req,res)=>{
//     const prod=await product.findOne({id:req.params.id})
//    })
//    app.delete('/addDetail/:id',async(req,res)=>{
//     const prod=await product.findOneAndDelete({id:req.params.id})

//    res.json(prod)
//  } )





const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


let orders = [
  {
    orderID: 1,
    orderName:"nandha",
    orderCategory:"Headphone",
    orderPrice:"500",
    orderStock:"7",
    orderLoc:"chennai"
  },
  {
    orderID: 2,
    orderName:"selva",
    orderCategory:"Mouse",
    orderPrice:"800",
    orderStock:"9",
    orderLoc:"Bangluru"
  },
  {
    orderID: 3,
    orderName:"Ram",
    orderCategory:"Radio",
    orderPrice:"1500",
    orderStock:"5",
    orderLoc:"Salem"
  },
];


app.get("/", (req, res) => {
  res.json(orders);
});

app.post("/", (req, res) => {
  const newOrder = { id: Date.now(), ...req.body };
  orders.push(newOrder);
  res.json(newOrder);
});

app.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  orders = orders.map((i) =>(i.id === id ? { ...i, ...req.body } : i));
  res.json({ ok: true });
});

app.listen(5000, () => console.log("Server running on 5000"));
git init
git add project-nk
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Nandhakumar2007/Nandha.git
git push -u origin main