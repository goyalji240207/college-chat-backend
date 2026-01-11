const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    sender: String,
    text: String,
    type: {
      type: String,
      enum: ["normal", "confession", "dm"],
      default: "normal",
    },
    roomId: String, // DM room id
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", MessageSchema);


