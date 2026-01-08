const User = require("../models/user.model");
const Message = require('../models/message.model');
const cloudinary = require('../utils/cloudinary')
const getUserForSidebar = async (req, res) => {
  try {
    const loggedInUser = req.user._id;
    const filterUser = await User.find({ _id: { $ne: loggedInUser } })
    return res.status(200).json(filterUser)
  } catch (error) {
    console.log("error in getUserForSidebar ", error);
    return res.status(500).json({ message: "Internal server error" })
  }
}

const getMessages = async (req, res) => {
  try {
    const { id: userToChat } = req.params;
    const myId = req.user._id;

    const message = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChat },
        { senderId: userToChat, receiverId: myId }
      ]
    })
    res.status(200).json(message)
  } catch (error) {
    console.log("Error in getMessages controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
}
const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    console.log(image);
    let imageUrl
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }
    const message = await Message.create({ senderId, receiverId, text, image: imageUrl })
    return res.status(201).json(message);
  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }

}

module.exports = {
  getUserForSidebar,
  getMessages,
  sendMessage,
}