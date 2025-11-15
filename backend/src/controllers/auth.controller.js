const db = require("../models");
const jwt = require("jsonwebtoken");
const User = db.User;
console.log("User",User)
// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({ message: "Email and password are required." });
    }

    const user = await User.create({ email, password });
    res.status(201).send({ message: "User registered successfully!", userId: user.id });
  
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).send({ message: "Email is already in use." });
    }
    res.status(500).send({ message: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email: email } });

    if (!user) {
      return res.status(404).send({ message: "User not found." });
    }

    const passwordIsValid = await user.comparePassword(password);
    if (!passwordIsValid) {
      return res.status(401).send({
        message: "Invalid Password!",
        accessToken: null,
      });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: 86400, // 24 hours
    });

    res.status(200).send({
      id: user.id,
      email: user.email,
      accessToken: token,
    });
  
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};