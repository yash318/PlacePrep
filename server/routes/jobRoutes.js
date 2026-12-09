
const express = require("express");
const router = express.Router();

const {
  getJobs,
  getJobById,
} = require("../controllers/jobController");

const protect = require("../middleware/authMiddleware");

// Get all active jobs
router.get("/", protect, getJobs);

// Get one job by ID
router.get("/:id", protect, getJobById);

module.exports = router;
