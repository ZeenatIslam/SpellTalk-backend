require('dotenv').config();
const express = require('express');
const { Server } = require('socket.io');
const { createServer } = require('http');
const cors = require('cors');
const ConnectDB = require("./utils/db");
const authRoutes = require("./router/auth-router");
const Message = require("./models/message-model");

const app = express();
app.use(cors());
app.use(express.json());


const server = createServer(app);
app.get("/", (req,res)=>{
  res.send("Backend Running Successfully");
});
app.use("/api/auth", authRoutes);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let users = new Map();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("register", (userId) => {
    users.set(userId, socket.id);
  });

  socket.on("sendMessage", async (data) => {
    try {
      const { senderId, receiverId, message } = data;

      const newMessage = await Message.create({
        senderId,
        receiverId,
        message
      });

      const receiverSocket = users.get(receiverId);

      
      // receiver
      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveMessage", newMessage);
      }

    } catch (error) {
      console.error(error);
    }
  });

  socket.on("disconnect", () => {
    for (let [userId, socketId] of users.entries()) {
      if (socketId === socket.id) {
        users.delete(userId);
      }
    }
    console.log("User disconnected");
  });
});
const PORT=process.env.PORT|| 5000;
ConnectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});