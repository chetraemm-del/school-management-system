
import mongoose from "mongoose";

const schema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: [true, "Student is required!"]
    },

    class: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Class",
        required: [true, "Class is required!"]
    },

    date: {
        type: Date,
        required: [true, "Date is required!"]
    },

    status: {
        type: String,
        enum: ["Present", "Absent", "Late"],
        required: [true, "Status is required!"]
    }
});

schema.index(
    { student: 1, class: 1, date: 1 },
    { unique: true }
);

const Attendance = mongoose.model("Attendance", schema);

export default Attendance;