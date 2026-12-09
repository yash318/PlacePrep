
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
} = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");

// Get logged-in student's applications
router.get("/", protect, getMyApplications);

// Apply for a job
router.post("/:jobId", protect, applyForJob);

module.exports = router;
