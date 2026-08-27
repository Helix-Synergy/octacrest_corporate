const express = require("express");
const app=express();
const cors=require("cors");
const dotenv=require("dotenv");
dotenv.config();
const router = require("./routes/route");
const paymentRoutes = require("./routes/paymentRoutes");
const ConnectionDB=require("./config/db");
ConnectionDB();

// middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);
app.use("/api/payment", paymentRoutes);

// server 
app.listen(process.env.PORT,()=>{
    console.log(`Server is running`);
})