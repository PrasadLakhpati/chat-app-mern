import mongoose from "mongoose";

const connectToMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URI)
        console.log("Connected to mongo db")
    } catch (error) {
        console.log("Error while connecting to mongodb",error.message)
    }
}

export default connectToMongoDB;