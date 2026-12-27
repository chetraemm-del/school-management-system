import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    }
})
const Subject = mongoose.model('Subject', classSchema);
export default Subject;