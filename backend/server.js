const express = require("express");
const app=express();
const cors=require("cors");
const dotenv=require("dotenv");
dotenv.config();
const router = require("./routes/route");
const paymentRoutes = require("./routes/paymentRoutes");
const ConnectionDB=require("./config/db");


// middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);
app.use("/api/payment", paymentRoutes);

// server 
const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await ConnectionDB();
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  } catch (error) {
    console.error("Database connection failed; server not started:", error.message);
    process.exit(1);
  }
}

startServer();