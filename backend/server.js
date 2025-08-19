import express from "express"
import "dotenv/config"
import { connectDB } from "./config/database.js";
import todoRoutes from "./routes/todoListRoutes.js"

// Set timezone to Indian Standard Time
process.env.TZ = 'Asia/Kolkata';

connectDB();
const app=express();
const port= process.env.PORT || 8000;
app.use(express.json())
app.use("/api/todo",todoRoutes)
app.listen(port,()=>{
    console.log(`server started: ${port}`)
})