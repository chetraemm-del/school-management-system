import express from "express";
import {
  createGrade,
  getAllGrades,
  getGradeById,
  updateGrade,
  deleteGrade,
} from "../controller/grade.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/", restrict("admin", 'teacher'), createGrade);
router.get("/", restrict("admin", "office", "teacher"), getAllGrades);
router.get("/:id", restrict("admin", "office", "teacher"), getGradeById);
router.patch("/:id", restrict("admin", 'teacher'), updateGrade);
router.delete("/:id", restrict("admin"), deleteGrade);

export default router;
