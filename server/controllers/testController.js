
const Test = require("../models/Test");
const TestAttempt = require("../models/TestAttempt");

// Get all active tests (without correct answers)
const getTests = async (req, res) => {
  try {
    const tests = await Test.find({ status: "Active" })
      .select("-questions.correctAnswer -questions.explanation")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, tests });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tests" });
  }
};

// Get single test by ID (without correct answers)
const getTestById = async (req, res) => {
  try {
    const test = await Test.findOne({
      _id: req.params.id,
      status: "Active",
    }).select("-questions.correctAnswer -questions.explanation");

    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    res.status(200).json({ success: true, test });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch test" });
  }
};

// Submit test and calculate score on backend
const submitTest = async (req, res) => {
  try {
    const { answers } = req.body;

    if (!Array.isArray(answers)) {
      return res.status(400).json({ message: "Answers must be an array" });
    }

    const test = await Test.findOne({
      _id: req.params.id,
      status: "Active",
    });

    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    let score = 0;

    answers.forEach((answer) => {
      const questionIndex = answer.questionIndex;
      const selectedAnswer = answer.selectedAnswer;

      if (
        Number.isInteger(questionIndex) &&
        Number.isInteger(selectedAnswer) &&
        questionIndex >= 0 &&
        questionIndex < test.questions.length &&
        selectedAnswer >= 0 &&
        selectedAnswer < test.questions[questionIndex].options.length &&
        selectedAnswer === test.questions[questionIndex].correctAnswer
      ) {
        score++;
      }
    });

    const attempt = await TestAttempt.create({
      student: req.user._id,
      test: test._id,
      answers,
      score,
      totalMarks: test.questions.length,
    });

    res.status(201).json({
      success: true,
      message: "Test submitted successfully",
      result: {
        score,
        totalMarks: test.questions.length,
        percentage: Math.round((score / test.questions.length) * 100),
        attemptId: attempt._id,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit test" });
  }
};

module.exports = {
  getTests,
  getTestById,
  submitTest,
};
