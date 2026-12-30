const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const students = [
    { id: 1, name: "Rahul", course: "MERN", status: "Active" },
    { id: 2, name: "Priya", course: "Java", status: "Active" },
    { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
    { id: 4, name: "Sneha", course: "Python", status: "Active" }
];

app.get("/api/students", (req, res) => {
    res.json(students);
});

app.get("/api/students/active", (req, res) => {
    res.json(students.filter((student) => student.status === "Active"));
});

app.get("/api/students/inactive", (req, res) => {
    res.json(students.filter((student) => student.status === "Inactive"));
});

app.get("/api/students/count", (req, res) => {
    res.json({ count: students.length });
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Student API listening on http://localhost:${PORT}`);
});