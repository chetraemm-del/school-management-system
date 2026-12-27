import express from "express";
import {
  createExam, getAllExam, getExamById, updateExam, deleteExam
} from "../controller/exam.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/",restrict('admin'), createExam);
router.get("/",restrict('admin', 'office', 'teacher'), getAllExam);
router.get("/:id",restrict('admin', 'office', 'teacher'), getExamById);
router.patch("/:id",restrict('admin'), updateExam);
router.delete("/:id",restrict('admin'), deleteExam);

export default router;