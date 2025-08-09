import express from 'express';  
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import dotenv from "dotenv";
import {connectDB} from "./lib/db.js"; // Import the database connection function
import cookieParser from "cookie-parser";
import cors from "cors";
import {  app, server } from "./lib/socket.js";




dotenv.config();
const PORT = process.env.PORT

app.use(express.json());                          // Middleware to get json data out of body
app.use(cookieParser());

app.use(cors({
    
    origin: "http://localhost:5173",            // Replace with your frontend URL
    credentials: true,                         // Allow credentials (cookies, authorization headers, etc.) to be sent

})); 

app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)


server.listen(PORT, () =>{
    console.log("Server is running on PORT:" +PORT);
    connectDB();

});
