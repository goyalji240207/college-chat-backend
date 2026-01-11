const router = require("express").Router();
const Room = require("../models/Room");
const auth = require("../middleware/authMiddleware");

// Create room
router.post("/", auth, async (req, res) => {
  const room = await Room.create(req.body);
  res.json(room);
});

// Get rooms
router.get("/", auth, async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

module.exports = router;
