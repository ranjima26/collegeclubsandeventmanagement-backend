const users = require("../model/userModel");
const jwt = require('jsonwebtoken');

//register
// 
exports.registerController = async (req, res) => {
  console.log("inside Register controller");
  const { username, email, password, role, club } = req.body; //destructuring

  try {
    //  Check if user already exists
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists. Please login" });
    }

    //  Create new user
    const newUser = new users({
      username,
      email,
      password,
      role: role || "user",   
      club: club || ""        
    });

    await newUser.save();

    
    const userWithoutPassword = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      club: newUser.club,
      profile: newUser.profile
    };

    return res.status(200).json({
      message: "Registration successful",
      user: userWithoutPassword
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error });
  }
};

//login

exports.loginController = async (req, res) => {
  console.log("inside login controller");
  const { email, password } = req.body;

  try {
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found. Please register" });
    }

    if (existingUser.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    //  Create token with userId, email, role
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
      },
      process.env.JWTSecretKey,
      { expiresIn: "1d" }
    );

    
    const userWithoutPassword = {
      _id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      role: existingUser.role,
      club: existingUser.club,
      profile: existingUser.profile
    };

    return res.status(200).json({
      message: "Login successful",
      existingUser: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error });
  }
};

