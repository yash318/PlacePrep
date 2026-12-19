
const Application = require("../models/Application");
const Notification = require("../models/Notification");

// Update application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    // Only TPO and Company users can update status
    if (!["tpo", "company"].includes(req.user.role)) {
      return res.status(403).json({
        message: "You are not allowed to update application status",
      });
    }

    const application = await Application.findById(id).populate("job");

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    const oldStatus = application.status;

    application.status = status;
    await application.save();

    // Notify the student
    if (oldStatus !== status) {
      await Notification.create({
        user: application.student,
        title: "Application Status Updated",
        message: `Your application for ${application.job.title} at ${application.job.company} is now ${status}.`,
        type: "Application",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update application status",
      error: error.message,
    });
  }
};

module.exports = { updateApplicationStatus };
