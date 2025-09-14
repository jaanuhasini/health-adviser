const User = require('../models/User');

// Signup
const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ username, email, password });
    await user.save();

    res.redirect('/dashboard.html');
  } catch (error) {
    console.error("Error: ", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({ message: "Email not found, please signup first" });
    }

    if (existingUser.password !== password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    res.redirect('/dashboard.html');
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).send('Server Error');
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createUser, loginUser, getUsers };