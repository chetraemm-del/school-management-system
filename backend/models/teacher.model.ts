import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    teacherId: {
        type: String,
        required:[true, 'Teacher ID is required'],
    },
    firstName: {
        type: String,
        required:[true, 'First name is required'],
    },
    lastName: {
        type: String,
        required:[true, 'Last name is required'],
    },
    imageUrl: {
        type: String,
        default: 'default-avatar-profile-icon-of-social-media-user-vector.jpg',
    },
    gender: {
        type: String,
        required:[true, 'Gender is required'],
    },
    dateOfBirth: {
        type: Date,
        required:[true, 'Date of birth is required'],
    },
    phone:{
        type: String,
        required:[true, 'Phone number is required'],
    },
    email:{
        type: String,
        required:[true, 'Email is required'],
    },
    address:{
        type: String,
        required:[true, 'Address is required'],
    },
    isActive:{
        type: Boolean,
        default: true,
    },

})

const Teacher = mongoose.model('Teacher', teacherSchema);
export default Teacher;