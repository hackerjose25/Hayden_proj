const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  department: {
    type: String,
    default: "CSE",
  },
  semester: {
    type: String,
    default: "Sem 1",
  },
  day: {
    type: String,
    required: true,
  },
  period: {
    type: Number,
    required: true,
  },
  timeSlot: {
    type: String,
    default: "",
  },
  subject: {
    type: String,
    required: true,
  },
  faculty: {
    type: String,
    default: "",
  },
  room: {
    type: String,
    default: "",
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Timetable", timetableSchema);
