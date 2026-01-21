const CustomError = require("../errors/custom-error");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const login = async (req, res) => {
  const { password, username } = req.body;
  if (!username || !password) {
    throw new CustomError("plasse provide email and password", 400);
  }

  const id = new Date().getDate();

  const token = jwt.sign({ id, username }, process.env.KEY_JWT, {
    expiresIn: "30d",
  });

  res.status(200).json({ stasus: "sussecc", token });
};

const dashbord = async (req, res) => {

  console.log(res.user.token);
  
  const luckyNumber = Math.floor(Math.random() * 100);
  res
    .status(200)
    .json({ msg: `hallo ${res.user.username} number is ${luckyNumber} `,  });
};
module.exports = {
  login,
  dashbord,
};
