const mongoose = require("mongoose");

const eventParticipationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event", 
      required: true,
    },
   clubName: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",   
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,     
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("eventParticipation", eventParticipationSchema);