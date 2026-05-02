require('dotenv').config();
const connectDB=require("mongoose");
const URI=process.env.MONGO_URI;
const ConnectDB=async()=>{
    try{
        await connectDB.connect(URI);
        console.log("MongoDB connected successfully");

    
}catch(error){
    console.error("connection failed",error);
    process.exit(1);
}
}
module.exports=ConnectDB;