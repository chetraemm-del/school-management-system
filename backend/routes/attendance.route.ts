import express from "express";

import {
    createAttendance,
    getAllAttendance,
    getAttendanceById,
    updateAttendance,
    deleteAttendance
} from "../controller/attendance.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/",restrict('admin', 'teacher'), createAttendance);

router.get("/",restrict('admin', 'office', 'teacher'), getAllAttendance);

router.get("/:id",restrict('admin', 'office', 'teacher'), getAttendanceById);

router.patch("/:id",restrict('admin', 'teacher'), updateAttendance);

router.delete("/:id",restrict('admin', 'teacher'), deleteAttendance);

export default router;