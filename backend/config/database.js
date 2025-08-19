import mongoose from "mongoose"
export const connectDB= async()=>{
    mongoose.connection.on("connected",()=>{
        console.log("✅ mongoDB Connected")
    })
    await mongoose.connect(`${process.env.MONGO_URI}`)
}