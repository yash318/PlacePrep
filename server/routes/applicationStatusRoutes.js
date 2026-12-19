
const express = require("express");
const router = express.Router();

const {
  updateApplicationStatus,
} = require("../controllers/applicationStatusController");

const authMiddleware = require("../middleware/authMiddleware");

router.patch("/:id/status", authMiddleware, updateApplicationStatus);

module.exports = router;
