
const TestAttempt = require("../models/TestAttempt");

const getMyAttempts = async (req, res) => {
  try {
    const attempts = await TestAttempt.find({
      student: req.user._id,
    })
      .populate("test", "title category duration")
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      attempts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch test history",
    });
  }
};

module.exports = { getMyAttempts };
