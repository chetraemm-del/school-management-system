import mongoose from 'mongoose';

const classSubjectSchema = new mongoose.Schema({
    class:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',
        required: [true, 'Class is required'],  
    },
    subject:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: [true, 'Subject is required'],
    },
    teacher:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Teacher',
        required: [true, 'Teacher is required'],
    }
    })

const ClassSubject = mongoose.model('ClassSubject', classSubjectSchema);
export default ClassSubject;