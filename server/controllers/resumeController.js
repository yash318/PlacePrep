
const Resume = require("../models/Resume");

// Get logged-in user's resume
const getResume = async (req, res) => {
  try {
    let resume = await Resume.findOne({ user: req.user._id });

    if (!resume) {
      resume = await Resume.create({
        user: req.user._id,
        projects: [],
        experiences: [],
      });
    }

    res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch resume",
      error: error.message,
    });
  }
};

// Save or update logged-in user's resume
const saveResume = async (req, res) => {
  try {
    const { projects, experiences } = req.body;

    if (!Array.isArray(projects) || !Array.isArray(experiences)) {
      return res.status(400).json({
        success: false,
        message: "Projects and experiences must be arrays",
      });
    }

    const resume = await Resume.findOneAndUpdate(
      { user: req.user._id },
      {
        $set: {
          projects,
          experiences,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Resume saved successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to save resume",
      error: error.message,
    });
  }
};

module.exports = {
  getResume,
  saveResume,
};
