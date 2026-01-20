import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"
import { getReceiverSocketId, io } from "../socket/socket.js"

export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        let conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] },
        })

        if(!conversation){
            conversation = await Conversation.create({
                participants: [senderId, receiverId]
            })
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            message,
        })

        if(newMessage){
            conversation.messages.push(newMessage._id)
        }

        // await conversation.save()
        // await newMessage.save()

        // This will run in parallel
        await Promise.all([conversation.save(), newMessage.save()]);

        // SOCKET IO Functionality will go here
        const reveiverSocketId = getReceiverSocketId(receiverId);
        if(reveiverSocketId){
            // io.to(<socketId>).emit(<eventName>, <data>) is used to emit/send event to a specific client using socketId
            io.to(reveiverSocketId).emit("newMessage", newMessage);
        }

        res.status(201).json(newMessage);

    } catch (error) {
        console.log("Error in send message controler", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}

export const getMessages = async (req, res) => {
    try {

        const {id:userToChatId} = req.params;
        const senderId = req.user._id;

        const conversation = await Conversation.findOne({
            participants: { $all: [senderId, userToChatId] },
        }).populate("messages") // Not Refrence but Actual Message

        if(!conversation) return res.status(200).json([])

        const messages = conversation.messages

        res.status(200).json(conversation.messages)
        
    } catch (error) {
        console.log("Error in getMessages controler", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}