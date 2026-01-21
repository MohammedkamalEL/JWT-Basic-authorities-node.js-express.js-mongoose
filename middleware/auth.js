const CustomError = require("../errors/custom-error");
const jwt = require("jsonwebtoken");


const authorizationMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;


  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new CustomError("un authorization", 401);
  }
  const token = authHeader.split(" ")[1];

  try {
    const decode = jwt.verify(token, process.env.KEY_JWT);
    res.user = { id, username, } = decode
    next();

  } catch (error) {
    throw new CustomError("token not wright", 401);
  }

};

module.exports = authorizationMiddleware;
