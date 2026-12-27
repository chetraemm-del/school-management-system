import mongoose from 'mongoose'

const enrollmentSchema = new mongoose.Schema({
    student: {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Student'
    },
    class:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Class"
    }
})
const Enrollment = mongoose.model("Enrollment", enrollmentSchema)
export default Enrollment;