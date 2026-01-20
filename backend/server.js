import express from "express";
import dotenv from "dotenv";
dotenv.config()
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js"

import connectToMongoDB from "./db/connectToMongoDB.js";
import { app, server } from "./socket/socket.js";

// const app = express()
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json()) // To parse incoming request with JSON payloads (from req.body)
app.use(cookieParser()) // To parse the incoming cookies from req.bodies

app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)
app.use("/api/users", userRoutes)

app.use(express.static(path.join(__dirname, "/frontend/dist")));

app.get(/^\/(?!api).*/, (req, res) => { // Serve index.html for all non-API routes
	res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

app.use(express.urlencoded({extended: true, limit: "16kb"})) 

server.listen(PORT, () => {
    connectToMongoDB();
    console.log(`Server is running on port ${PORT}`)
});
 
export default app; 