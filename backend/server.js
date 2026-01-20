import express from "express";
import dotenv from "dotenv";
dotenv.config()
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js"

import connectToMongoDB from "./db/connectToMongoDB.js";
import { app, server } from "./socket/socket.js";

// const app = express()
const PORT = process.env.PORT || 5000;


app.use(express.json()) // To parse incoming request with JSON payloads (from req.body)
app.use(cookieParser()) // To parse the incoming cookies from req.bodies
app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)
app.use("/api/users", userRoutes)

app.get("/", (req, res) => {
    res.send("Hello")
});


app.use(express.urlencoded({extended: true, limit: "16kb"})) 

server.listen(PORT, () => {
    connectToMongoDB();
    console.log(`Server is running on port ${PORT}`)
});
 
export default app; 