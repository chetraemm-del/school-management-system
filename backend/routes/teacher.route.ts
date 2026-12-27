import express from "express";
import {
    createTeacher,
    getAllTeachers,
    getTeacherById,
    updateTeacher,
    deleteTeacher,
} from "../controller/teacher.controller.js";
import restrict from "../guards/restrict.guard.js";
const router = express.Router();

router.post("/",restrict('admin'), createTeacher);
router.get("/",restrict('admin', 'office', 'teacher'), getAllTeachers);
router.get("/:id",restrict('admin', 'office', 'teacher'), getTeacherById);
router.put("/:id",restrict('admin',), updateTeacher);
router.delete("/:id",restrict('admin'), deleteTeacher);

export default router;