const jwt = require("jsonwebtoken");
const db = require("../models");
const User = db.User;

const verifyToken = (req, res, next) => {
  let token = req.headers["x-access-token"];

  if (!token) {
    return res.status(403).send({
      message: "No token provided!",
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).send({
        message: "Unauthorized!",
      });
    }
    // 'decoded.id' is the 'id' (primary key) of the User, not the uniqueId
    req.userId = decoded.id; 
    next();
  });
};

module.exports = { verifyToken };