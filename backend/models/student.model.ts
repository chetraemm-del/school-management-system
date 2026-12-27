import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required:[true, 'Student ID is required'],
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
    address:{
        type: String,
        required:[true, 'Address is required'],
    },
    parent:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Parent'
    },
    isActive:{
        type: Boolean,
        default: true,
    },
},)

const Student = mongoose.model('Student', studentSchema);
export default Student;