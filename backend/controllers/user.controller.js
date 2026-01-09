import User from "../models/user.model.js"

export const getUsersForSidebar = async (req, res) => {
    try {

        const loggedInUserId = req.user._id

        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password") // it will find all user id's not equal to loggedInUserId

        res.status(200).json(filteredUsers)

    } catch (error) {
        console.error("error in getUsersForSidebar", error.messages)
        res.status(500).json({ error: "Internal server error" })
    }
}