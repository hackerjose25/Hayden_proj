const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Timetable = require("../models/Timetable");

// In-memory fallback store when MongoDB is not connected
let memoryTimetable = [
  { _id: "tt-1", department: "CSE", semester: "Sem 1", day: "Monday", period: 1, timeSlot: "09:00 - 09:50", subject: "Data Structures", faculty: "Dr. Anita", room: "CS-101" },
  { _id: "tt-2", department: "CSE", semester: "Sem 1", day: "Monday", period: 2, timeSlot: "09:50 - 10:40", subject: "Discrete Math", faculty: "Prof. Rajesh", room: "CS-101" },
  { _id: "tt-3", department: "CSE", semester: "Sem 1", day: "Tuesday", period: 1, timeSlot: "09:00 - 09:50", subject: "Operating Systems", faculty: "Dr. Kumar", room: "CS-102" },
  { _id: "tt-4", department: "CSE", semester: "Sem 1", day: "Wednesday", period: 3, timeSlot: "11:00 - 11:50", subject: "DBMS Lab", faculty: "Prof. Meena", room: "Lab-2" },
  { _id: "tt-5", department: "CSE", semester: "Sem 1", day: "Thursday", period: 2, timeSlot: "09:50 - 10:40", subject: "Computer Networks", faculty: "Dr. Suresh", room: "CS-104" },
  { _id: "tt-6", department: "CSE", semester: "Sem 1", day: "Friday", period: 4, timeSlot: "11:50 - 12:40", subject: "Software Engineering", faculty: "Prof. Priya", room: "CS-101" },
];

const isDbConnected = () => mongoose.connection.readyState === 1;

// GET TIMETABLE (Student & HOD view)
router.get("/", async (req, res) => {
  const { department, semester } = req.query;
  const filter = {};
  if (department) filter.department = department;
  if (semester) filter.semester = semester;

  try {
    if (isDbConnected()) {
      const entries = await Timetable.find(filter).sort({ day: 1, period: 1 });
      return res.json(entries);
    }

    const entries = memoryTimetable.filter((item) => {
      if (department && item.department !== department) return false;
      if (semester && item.semester !== semester) return false;
      return true;
    });
    return res.json(entries);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// CREATE OR UPSERT TIMETABLE SLOT (HOD modify)
router.post("/", async (req, res) => {
  const { department = "CSE", semester = "Sem 1", day, period, timeSlot = "", subject, faculty = "", room = "" } = req.body;

  if (!day || !period || !subject) {
    return res.status(400).json({ message: "Day, period, and subject are required." });
  }

  try {
    if (isDbConnected()) {
      const updated = await Timetable.findOneAndUpdate(
        { department, semester, day, period: Number(period) },
        {
          department,
          semester,
          day,
          period: Number(period),
          timeSlot,
          subject,
          faculty,
          room,
          updatedAt: new Date(),
        },
        { new: true, upsert: true }
      );
      return res.json({ message: "Timetable slot saved", entry: updated });
    }

    const idx = memoryTimetable.findIndex(
      (item) =>
        item.department === department &&
        item.semester === semester &&
        item.day === day &&
        Number(item.period) === Number(period)
    );

    const entry = {
      _id: idx >= 0 ? memoryTimetable[idx]._id : `tt-${Date.now()}`,
      department,
      semester,
      day,
      period: Number(period),
      timeSlot,
      subject,
      faculty,
      room,
    };

    if (idx >= 0) {
      memoryTimetable[idx] = entry;
    } else {
      memoryTimetable.push(entry);
    }

    return res.json({ message: "Timetable slot saved", entry });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// UPDATE TIMETABLE SLOT BY ID (HOD modify)
router.put("/:id", async (req, res) => {
  try {
    if (isDbConnected()) {
      const updated = await Timetable.findByIdAndUpdate(
        req.params.id,
        { ...req.body, updatedAt: new Date() },
        { new: true }
      );
      if (!updated) return res.status(404).json({ message: "Slot not found" });
      return res.json({ message: "Timetable slot updated", entry: updated });
    }

    const idx = memoryTimetable.findIndex((item) => item._id === req.params.id);
    if (idx < 0) return res.status(404).json({ message: "Slot not found" });
    memoryTimetable[idx] = { ...memoryTimetable[idx], ...req.body };
    return res.json({ message: "Timetable slot updated", entry: memoryTimetable[idx] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE TIMETABLE SLOT (HOD modify)
router.delete("/:id", async (req, res) => {
  try {
    if (isDbConnected()) {
      await Timetable.findByIdAndDelete(req.params.id);
      return res.json({ message: "Timetable slot deleted" });
    }

    memoryTimetable = memoryTimetable.filter((item) => item._id !== req.params.id);
    return res.json({ message: "Timetable slot deleted" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
