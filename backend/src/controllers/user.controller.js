import User from "../models/User.js";

// Register a new user
export const registerUser = async(req, res) => {
    try{
        const { username, email, password } = req.body;

        // Check required fields
        if(!username || !email || !password){
            return res.status(400).json({
                success: false,
                message: "Name, email, password are required fields"
            });
        }

        // Check is user exists
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        // Create new user
        const newUser = await User.create({
            username, 
            email,
            password
        });

        // Remove password from response
        const userResponse = newUser.toObject();
        delete userResponse.password;

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: userResponse
        });

    } catch(error){
        console.error("Registration error: ", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
export const getUsers = async(req, res) => {
    try{
        const users = await User.find().select('-password');
        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });
    } catch(error){
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};