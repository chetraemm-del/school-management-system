import mongoose from "mongoose";

const schema = new mongoose.Schema({
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: [true, "Class is required!"],
  },

  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: [true, "Subject is required!"],
  },
  name : {
    type : String,
    required : [true, 'Name is required!']
  },
  date : {
    type : Date,
    required : [true, 'Date is required!']
  },
  totalScore :{
    type: Number,
    required : [true, 'Total score is required!']
  }
});

const Exam = mongoose.model('Exam', schema);

export default Exam