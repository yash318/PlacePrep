
require("dotenv").config();

const mongoose = require("mongoose");
const Job = require("./models/Job");

const sampleJobs = [
  {
    company: "TCS",
    title: "Graduate Trainee",
    description: "Work on software development, testing and enterprise applications.",
    location: "Ahmedabad",
    jobType: "Full-time",
    salary: "3.5 - 4.5 LPA",
    eligibility: "B.Tech Computer/IT, minimum 6 CGPA",
    requiredSkills: ["Java", "SQL", "Problem Solving"],
    minCGPA: 6,
    deadline: new Date("2027-01-31"),
  },
  {
    company: "Infosys",
    title: "Systems Engineer",
    description: "Develop and maintain software solutions for enterprise clients.",
    location: "Pune",
    jobType: "Full-time",
    salary: "3.6 LPA",
    eligibility: "B.Tech Computer/IT, minimum 6 CGPA",
    requiredSkills: ["Java", "Python", "SQL"],
    minCGPA: 6,
    deadline: new Date("2027-02-15"),
  },
  {
    company: "Odoo",
    title: "Junior Software Developer",
    description: "Build web applications and business software features.",
    location: "Gandhinagar",
    jobType: "Full-time",
    salary: "4 - 6 LPA",
    eligibility: "Computer Engineering or IT graduates",
    requiredSkills: ["Python", "JavaScript", "PostgreSQL"],
    minCGPA: 6,
    deadline: new Date("2027-02-20"),
  },
  {
    company: "Tech Solutions",
    title: "MERN Stack Intern",
    description: "Work with the development team on modern full-stack applications.",
    location: "Ahmedabad",
    jobType: "Internship",
    salary: "₹10,000/month",
    eligibility: "Students with basic web development knowledge",
    requiredSkills: ["React", "Node.js", "MongoDB"],
    minCGPA: 5,
    deadline: new Date("2027-01-20"),
  },
  {
    company: "Wipro",
    title: "Project Engineer",
    description: "Contribute to software engineering and application development projects.",
    location: "Bengaluru",
    jobType: "Full-time",
    salary: "3.5 LPA",
    eligibility: "B.Tech Computer/IT",
    requiredSkills: ["C++", "Java", "Data Structures"],
    minCGPA: 6,
    deadline: new Date("2027-02-28"),
  },
];

async function seedJobs() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const existingJobs = await Job.countDocuments();

    if (existingJobs > 0) {
      console.log("Jobs already exist. No sample jobs inserted.");
    } else {
      await Job.insertMany(sampleJobs);
      console.log("Sample jobs inserted successfully");
    }
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedJobs();
