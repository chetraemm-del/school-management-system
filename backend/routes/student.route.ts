import express from "express";
import createStudent, { deleteStudent, getAllStudents, getStudentById, updateStudent } from "../controller/student.controller.js";
import restrict from "../guards/restrict.guard.js";
const router = express.Router();


router.post("/", restrict('admin', 'office'),createStudent);
router.get("/",restrict('admin', 'office', 'teacher'), getAllStudents);
router.get("/:id",restrict('admin', 'office', 'teacher'), getStudentById);
router.patch("/:id",restrict('admin', 'office'), updateStudent);
router.delete("/:id",restrict('admin', 'office'), deleteStudent);

export default router;