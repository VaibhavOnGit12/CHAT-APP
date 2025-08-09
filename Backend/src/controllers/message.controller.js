import User from "../models/user.model.js"; // Importing the User model
import Message from "../models/message.model.js"; // Importing the Message model
import mongoose from "mongoose";
import cloudinary from "../lib/cloudinary.js"; // Importing cloudinary configuration
import{ io, getReceiverSocketId} from "../lib/socket.js"; // Importing socket.io instance and utility function


export const getUsersForSidebar = async (req, res) => {

    try {
         const loggedInUserId = req.user._id;
         const filterUsers = await User.find({ _id: { $ne: loggedInUserId}}).select("-password");  //this will tell mongoose to find the user but not the current logged in user

        res.status(200).json(filterUsers);

    } catch(error){
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({message: "Server Error"});
    }
};


export const getMessages = async (req, res) => {

    try {
            const {id:userToChatId} = req.params;
            const senderId = req.user.id;

            const messages = await Message.find({
            $or:[
                {senderId:senderId, receiverId:userToChatId},
                {senderId:userToChatId, receiverId:senderId}
            ]
        })

        res.status(200).json(messages);
    } catch(error){
        console.error("Error in getMessages: ", error.message);
        res.status(500).json({message: "Server Error"});
    }
};


export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl = "";

    if (image) {
      try {
        const uploadResponse = await cloudinary.uploader.upload(image, {
          upload_preset: "Chat-app-unsigned", // 👈 use your unsigned preset name
        });
        imageUrl = uploadResponse.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError.message);
        return res.status(400).json({ message: "Image upload failed" });
      }
    }

    const newMessage = new Message({
      text,
      image: imageUrl,
      senderId,
      receiverId,
    });

    await newMessage.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      // Emit the new message to the receiver's socket
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error in sendMessage:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};