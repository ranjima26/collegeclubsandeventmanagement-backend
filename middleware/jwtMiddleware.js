const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    console.log(token);
    

    if (!token) {
      return res.status(401).json("Token missing");
    }

    const decoded = jwt.verify(token, process.env.JWTSecretKey);

    req.payload = {
      userId: decoded.userId,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return res.status(401).json("Invalid token");
  }
};

module.exports = jwtMiddleware;