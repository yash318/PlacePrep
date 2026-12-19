
const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

// Apply for a job
const applyForJob = async (req, res) => {
  try {
    const { coverLetter } = req.body;
    const studentId = req.user._id;
    const jobId = req.params.jobId;

    // Check whether job exists and is active
    const job = await Job.findOne({
      _id: jobId,
      status: "Active",
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or application is closed",
      });
    }

    // Check for duplicate application
    const existingApplication = await Application.findOne({
      student: studentId,
      job: jobId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }

    // Create application
    const application = await Application.create({
      student: studentId,
      job: jobId,
      coverLetter: coverLetter || "",
    });

    // Create notification
    try {
      await Notification.create({
        user: studentId,
        title: "Application Submitted!",
        message: `Your application for ${job.title} at ${job.company} has been submitted successfully.`,
        type: "Application",
      });
    } catch (notificationError) {
      console.error("Notification creation failed:", notificationError);
    }

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to apply for job",
      error: error.message,
    });
  }
};

// Get my applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.user._id,
    })
      .populate("job")
      .sort({ appliedAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
};
