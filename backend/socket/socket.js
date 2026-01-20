import { Server } from "socket.io";
import http from 'http'
import express from 'express'

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: ["http://localhost:3000"],
        methods: ["GET", "POST"]
    }
})


const userSocketMap = {}; // {userId: socketId}

export const getReceiverSocketId = (receiverId) => {
    return userSocketMap[receiverId];
}


io.on('connection', (socket) => {
    console.log("User connected:", socket.id);

    const userId = socket.handshake.query.userId;
    if(userId != "undefined") {
        userSocketMap[userId] = socket.id;
        console.log("User Socket Map:", userSocketMap);
    }

    // io.emit() is used to emit/send events to all connected clients
    io.emit("getOnlienUsers", Object.keys(userSocketMap));

    // socket.on is used to listen to the events. it can be used on both server and client side
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
        delete userSocketMap[userId]; // Remove user from the map on disconnect
        io.emit("getOnlienUsers", Object.keys(userSocketMap)); // Notify all clients about the updated online users
    });
})

export { app, io, server };