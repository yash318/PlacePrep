
const mongoose = require("mongoose");
require("dotenv").config();

const Test = require("./models/Test");

const tests = [
  {
    title: "Aptitude Mock Test - 1",
    category: "Aptitude",
    description: "Practice basic quantitative aptitude questions.",
    duration: 10,
    totalMarks: 5,
    questions: [
      {
        question: "What is 20% of 250?",
        options: ["25", "40", "50", "60"],
        correctAnswer: 2,
        explanation: "20% of 250 = 50.",
      },
      {
        question: "What is the average of 10, 20 and 30?",
        options: ["15", "20", "25", "30"],
        correctAnswer: 1,
        explanation: "Average = (10 + 20 + 30) / 3 = 20.",
      },
      {
        question: "If a product costs ₹500 and has a 10% discount, what is its selling price?",
        options: ["₹400", "₹450", "₹475", "₹490"],
        correctAnswer: 1,
        explanation: "10% of 500 = 50, so selling price = ₹450.",
      },
      {
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "30", "32"],
        correctAnswer: 3,
        explanation: "Each number is multiplied by 2.",
      },
      {
        question: "A train travels 120 km in 2 hours. What is its speed?",
        options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
        correctAnswer: 2,
        explanation: "Speed = Distance / Time = 120 / 2 = 60 km/h.",
      },
    ],
  },
  {
    title: "Technical Mock Test - 1",
    category: "Technical",
    description: "Test your basic programming and computer science knowledge.",
    duration: 10,
    totalMarks: 5,
    questions: [
      {
        question: "Which data structure uses FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        correctAnswer: 1,
        explanation: "Queue follows First In, First Out.",
      },
      {
        question: "Which language runs directly in a web browser?",
        options: ["C", "Java", "JavaScript", "Python"],
        correctAnswer: 2,
        explanation: "JavaScript is supported natively by web browsers.",
      },
      {
        question: "Which SQL command retrieves data?",
        options: ["INSERT", "UPDATE", "DELETE", "SELECT"],
        correctAnswer: 3,
        explanation: "SELECT retrieves records from a database.",
      },
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ],
        correctAnswer: 0,
        explanation: "HTML stands for Hyper Text Markup Language.",
      },
      {
        question: "Which of these is not a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        correctAnswer: 2,
        explanation: "HTML is a markup language, not a programming language.",
      },
    ],
  },
];

const seedTests = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const test of tests) {
      await Test.findOneAndUpdate(
        { title: test.title },
        test,
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Demo tests added successfully!");
  } catch (error) {
    console.error("Error seeding tests:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedTests();
