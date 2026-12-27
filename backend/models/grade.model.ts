import mongoose from "mongoose";

const schema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: [true, "Student is required!"],
  },
  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
    required: [true, "exam is required!"],
  },
  score: {
    type: Number,
    required: [true, "Score is required!"],
    min : [0, 'Score cannot be less than 0!']
  },
});

const Grade = mongoose.model('Grade', schema)
export default Grade
