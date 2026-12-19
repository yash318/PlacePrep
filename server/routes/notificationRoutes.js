
const express = require("express");
const router = express.Router();

const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  createNotification,
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");

// Create test notification
router.post("/test", authMiddleware, createNotification);

// Get all notifications
router.get("/", authMiddleware, getNotifications);

// Mark all notifications as read
router.patch("/read-all", authMiddleware, markAllAsRead);

// Mark a single notification as read
router.patch("/:id/read", authMiddleware, markAsRead);

module.exports = router;
