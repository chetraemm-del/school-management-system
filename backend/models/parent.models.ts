import mongoose from "mongoose";

const parentSchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true, 'Parent name is required'],
    },
    phone: {
        type: String,
        required:[true, 'Parent phone number is required'],
    },
    relationship: {
        type: String,
        required:[true, 'Parent relationship is required'],
    }

})
const Parent = mongoose.model("Parent" , parentSchema)
export default Parent;