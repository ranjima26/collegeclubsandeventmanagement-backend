const mongoose = require("mongoose");

const clubJoinSchema = new mongoose.Schema({
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Club",   
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",  
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
//   status: {
//     type: String,
//     default: "pending",
//   },
});

module.exports = mongoose.model("clubJoin", clubJoinSchema);