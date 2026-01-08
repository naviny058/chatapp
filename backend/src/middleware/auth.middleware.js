const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const protectRoute = async (req, res, next) => {
  try {
    //check token available
    //is token valid
    //check user exists in db
    //set user on req.user
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(404).json({ message: "Unauthorized No Token not provided " })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (!decoded) {
      return res.status(404).json({ message: "Unauthorized Invalid token " })
    }
    const user = await User.findById(decoded.userId).select("-password");
    req.user = user;
    next();
  } catch (error) {
    console.log('Internal erro on protectRoute', error);
    return res.status(500).json({ message: "Internal server error " })
  }
}
const validateRegisterRequest = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ message: "All field are required " })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "length of password should be >6 " })
    }
    const user = await User.findOne({ email })
    if (user) {
      return res.status(400).json({ message: "User with this email already exists" })
    }
    next()
  } catch (error) {
    console.log('auth midddleare error ', error);
    return res.status(500).json({ message: "Internal server error" })
  }
}
module.exports = {
  protectRoute,
  validateRegisterRequest,
};