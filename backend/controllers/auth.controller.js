import bcrypt from "bcryptjs"
import User from "../models/user.model.js"
import generateTokenAndSetCookie from "../utils/generateToken.js"

export const signup = async (req, res) => {
    try{
        console.log(req.body)
        const {fullName, username, password, confirmPassword, gender} = req.body 

        if(password !== confirmPassword){
            return res.status(400).json({error:"Password do not match"})
        }

        const user = await User.findOne({username})

        if(user){
            return res.status(400).json({error:"Username already exist"})
        }

        //Hash password here
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        //https://i.pravatar.cc/150?u=username

        const profilePic = `https://i.pravatar.cc/150?u=${username}`;

        const newUser = new User({
            fullName,
            username,
            password: hashedPassword,
            gender,
            profilePic
        })

        if(newUser){

            //Generate JWT token here
            generateTokenAndSetCookie(newUser._id, res)

            await newUser.save();

            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                username: newUser.username,
                profilePic: newUser.profilePic
            })
        }else{
            res.status(400).json({error: "Invalid user data"})
        }

    }catch (err){
        console.log("Error in signup controller")
        res.status(500).json({error:"Internal server error"})
    }
}

export const login = async (req, res) => {
    try {
        const {username, password} = req.body

        const user = await User.findOne({username}) 
        const isPasswordCorrect = await bcrypt.compare(password, user?.password || "");

        if(!user || !isPasswordCorrect){
            return res.status(400).json({error: "Invalid username or password"});
        }

        generateTokenAndSetCookie(user._id, res);

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            username: user.username,
            profilePic: user.profilePic,
        });

    } catch (error) {
        console.log("Error in login controller")
        res.status(500).json({error:"Internal server error"})
    }
}

export const logout = (req, res) => {
    try {
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message: "Log Out Successfull"})
    } catch (error) {
        console.log("Error in logout controller")
        res.status(500).json({error:"Internal server error"})
    }
}
