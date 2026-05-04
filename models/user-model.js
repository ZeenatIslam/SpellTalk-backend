require('dotenv').config();
const jwt = require("jsonwebtoken");
const mongoose = require('mongoose');
const bcrypt = require("bcrypt");
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,


    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    profileImage: {
        type: String,
        default: ""
    },
    phone: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        default: ""
    },

    lastLogin: {
        type: Date,
    }

}, {
    timestamps: true,
})

UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

UserSchema.methods.generateAuthToken = async function () {
    try {
        return jwt.sign({
            userID: this._id.toString(),
            email: this.email,

        }, process.env.JWT_SECRET_KEY, { expiresIn: "30d" });
    } catch (error) {
        throw error;
    }
}

const User = mongoose.model("User", UserSchema);
module.exports = User;