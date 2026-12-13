
const express = require("express");
const router = express.Router();

const {
  getTests,
  getTestById,
  submitTest,
} = require("../controllers/testController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getTests);
router.get("/:id", authMiddleware, getTestById);
router.post("/:id/submit", authMiddleware, submitTest);

module.exports = router;
