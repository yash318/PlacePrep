
const express = require("express");
const router = express.Router();

const { getMyAttempts } = require("../controllers/testAttemptController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getMyAttempts);

module.exports = router;
