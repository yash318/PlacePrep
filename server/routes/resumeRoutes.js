
const express = require("express");
const router = express.Router();

const {
  getResume,
  saveResume,
} = require("../controllers/resumeController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getResume);
router.put("/", authMiddleware, saveResume);

module.exports = router;
