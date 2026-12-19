const mongoose=require("mongoose");
async function ConnectionDB() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
  const connection = await mongoose.connect(process.env.MONGO_URI);
  console.log("Database connected successfully");
  return connection;
}
module.exports=ConnectionDB;