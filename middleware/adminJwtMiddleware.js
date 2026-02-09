const jwt = require("jsonwebtoken");

const adminMiddleware = (req, res, next) => {
  try {
    if (!req.payload || !req.payload.role) {
      return res.status(401).json("Missing token payload");//checking token is existed 
    }

    const { role } = req.payload;

    if (role !== "admin") {
      return res.status(403).json("Access denied. Admin only.");// checking user is admin
    }

    next();//call next
  } catch (error) {
    console.log( error);
    return res.status(500).json("Server error in admin middleware");
  }
};

module.exports = adminMiddleware;

//- req → request object
//- res → response object
//- next() → function to pass control to the next middleware/route
