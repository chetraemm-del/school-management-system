import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Class name is required'],
        unique: true,
        trim: true,
    },
    grade: {
        type: String,
        required: [true, 'Grade is required'],
        trim: true,
    },
    section: {
        type: String,
        required: [true, 'Section is required'],
        trim: true,
    },
    academicYear: {
        type: String,
        required: [true, 'Academic year is required'],
    },
    room : {
        type: String,
        required: [true, 'Room is required'],
        trim: true,
    },
})
const Class = mongoose.model('Class', classSchema);
export default Class;