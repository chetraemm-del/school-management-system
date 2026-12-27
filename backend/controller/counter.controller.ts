import Counter from "../models/counter.model.js";
const generateCode = async () => {
  const result = await Counter.findByIdAndUpdate(
    { _id: "student_code" },
    { $inc: { sequence_value: 1 } },
    { new: true, upsert: true },
  );
  const studentCode = `ST-${String(result.sequence_value).padStart(6, '0')}`;
  return studentCode;
};

const generateTeacherCode = async () => {
  const result = await Counter.findByIdAndUpdate(
    { _id: "teacher_code" },
    { $inc: { sequence_value: 1 } },
    { new: true, upsert: true },
  );
  const teacherCode = `TE-${String(result.sequence_value).padStart(6, '0')}`;
  return teacherCode;
}
export { generateCode, generateTeacherCode };