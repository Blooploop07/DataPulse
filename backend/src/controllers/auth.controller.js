import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Register a new user
export const loginUser = async(req, res) => {
    try{
        const {email, password} = req.body;
        // validation of input
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });
        }

        // Check if user exists
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select("+password");

        if(!user){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare password
        const ispasswordvalid = await user.comparePassword(password);
        if(!ispasswordvalid){
            return res.status(401).json({
                success: false,
                message: "Invalid PassWord"
            });
    }
    const token = jwt.sign(
        {
            userId: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );
    return res.status(200).json({
        success: true,
        message: "Login successful",
        token: token,
        user:{
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
} catch(error){
    console.error("login error", error);
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}
};
