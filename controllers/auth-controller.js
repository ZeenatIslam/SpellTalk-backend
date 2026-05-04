const User = require("../models/user-model");
const bcrypt = require("bcrypt");
const Message = require("../models/message-model");
const cloudinary = require("../utils/cloudinary");
const streamifier = require("streamifier");


const home = (req, res) => {
    try {
        res.status(200).send("Welcome to the home page");
    }
    catch (error) {
        res.status(400).send("INTERNAL SERVER ERROR");
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userExists = await User.findOne({ email });
        if (!userExists) {
            return res.status(400).send("User does not exist");

        }
        const isMatch = await bcrypt.compare(password, userExists.password);
        if (isMatch) {
            return res.status(200).
                json({ msg: "Login successful", token: await userExists.generateAuthToken(), userId: userExists._id.toString() });
        } else {
            return res.status(401).json({ msg: "INVALID CREDENTIALS" });

        }

    } catch (error) {
        res.status(400).send("INTERNAL SERVER ERROR");
    }
}

const register = async (req, res) => {
    try {
        const { username, email, password, phone, bio } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ msg: "User already exists" });
        }

      

       
        const newUser = await User.create({
            username,
            email,
            password,
            phone,
            bio,
        });

        res.status(201).json({
            msg: "User registered successfully",
            user: newUser,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error.message });
    }
}
const getAllUsers = async (req, res) => {
    try {
        const allUsers = await User.find().select("-password");
        if (!allUsers) {
            return res.status(404).json({ msg: "No users found" });
        }
        res.status(200).json({ usersData: allUsers });
    } catch (error) {
        res.status(500).json({ msg: "Server Error" })
        console.error(error);
    }
}

const getMessages = async (req, res) => {
    try {
        const { senderId, receiverId } = req.params;

        const allMessages = await Message.find({
            $or: [
                { senderId: senderId, receiverId: receiverId },
                { senderId: receiverId, receiverId: senderId }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(allMessages);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "server error" });
    }
};



module.exports = {
    home,
    login,
    register,
    getAllUsers,
    getMessages,
}