const router = require("express").Router();
const User = require("../models/User");

// get all users (public info only)
router.get("/", async (req, res) => {
  try {
    const users = await User.find({}, "username email college");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

module.exports = router;
