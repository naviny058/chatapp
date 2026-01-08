const bcrypt = require('bcrypt')
const User = require("../models/user.model");
const generateToken = require('../utils/utils')

const register = async (req, res) => {
  try {
    const { name, email, password, profilePic } = req.body;
    const newUser = new User({ name, email, password, profilePic })
    if (newUser) {
      generateToken(newUser._id, res)
      await newUser.save()

      res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      });
    } else {
      return res.status(400).json({ message: "Invalid credientials" })
    }
  } catch (error) {
    console.log('Error in register ', error);
    return res.status(500).json({ message: "Internal server Error" })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "User not exists " });
    }
    const isPasswordCorrect = bcrypt.compare(user.password, password)
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Incorrect password" });
    }
    generateToken(user._id, res)
    return res.status(200).json({ user })
  } catch (error) {
    console.log("Error in login", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
const logout = async (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 })
    return res.status(200).json({ message: "logout successfully" })
  } catch (error) {

  }
}
const updateProfile = async (req, res) => {

}
module.exports = {
  register,
  login,
  logout,
  updateProfile,
}