
const Job = require("../models/Job");
const Application = require("../models/Application");
const TestAttempt = require("../models/TestAttempt");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const studentId = req.user._id;

    const [
      totalJobs,
      applications,
      totalTests,
      user,
    ] = await Promise.all([
      Job.countDocuments({ status: "Active" }),
      Application.find({ student: studentId })
        .populate("job", "title company")
        .sort({ appliedAt: -1 }),
      TestAttempt.find({ student: studentId })
        .populate("test", "title category")
        .sort({ submittedAt: -1 }),
      User.findById(studentId).select("-password"),
    ]);

    const applicationStats = {
      total: applications.length,
      applied: 0,
      underReview: 0,
      shortlisted: 0,
      rejected: 0,
    };

    applications.forEach((application) => {
      if (application.status === "Applied") {
        applicationStats.applied++;
      } else if (application.status === "Under Review") {
        applicationStats.underReview++;
      } else if (application.status === "Shortlisted") {
        applicationStats.shortlisted++;
      } else if (application.status === "Rejected") {
        applicationStats.rejected++;
      }
    });

    const totalAttempts = totalTests.length;

    const averageScore =
      totalAttempts > 0
        ? Math.round(
            totalTests.reduce(
              (sum, attempt) =>
                sum +
                (attempt.totalMarks > 0
                  ? (attempt.score / attempt.totalMarks) * 100
                  : 0),
              0
            ) / totalAttempts
          )
        : 0;

    const profileFields = [
      "name",
      "phone",
      "college",
      "branch",
      "semester",
      "graduationYear",
      "cgpa",
      "skills",
      "bio",
      "linkedin",
      "github",
    ];

    const completedFields = profileFields.filter((field) => {
      const value = user?.[field];

      return (
        value !== undefined &&
        value !== null &&
        value !== "" &&
        (!Array.isArray(value) || value.length > 0)
      );
    }).length;

    const profileStrength = Math.round(
      (completedFields / profileFields.length) * 100
    );

    const recentApplications = applications.slice(0, 5).map((item) => ({
      type: "Application",
      title: item.job?.title || "Job",
      subtitle: item.job?.company || "Company",
      status: item.status,
      date: item.appliedAt,
    }));

    const recentTests = totalTests.slice(0, 5).map((item) => ({
      type: "Test",
      title: item.test?.title || "Mock Test",
      subtitle: `Score: ${item.score}/${item.totalMarks}`,
      status: "Completed",
      date: item.submittedAt,
    }));

    const recentActivity = [...recentApplications, ...recentTests]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    res.status(200).json({
      success: true,
      dashboard: {
        totalJobs,
        applications: applicationStats,
        totalTests: totalAttempts,
        averageScore,
        profileStrength,
        recentActivity,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      message: "Failed to fetch dashboard data",
    });
  }
};

module.exports = { getDashboardStats };
