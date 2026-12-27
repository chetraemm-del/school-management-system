import express from "express";
import {
  createClass,
    getAllClasses,
    getClassById,
    updateClass,
    deleteClass,
} from "../controller/class.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/",restrict('admin', 'office'), createClass);
router.get("/",restrict('admin', 'office', 'teacher'), getAllClasses);
router.get("/:id",restrict('admin', 'office', 'teacher'), getClassById);
router.patch("/:id",restrict('admin', 'office'), updateClass);
router.delete("/:id",restrict('admin', 'office'), deleteClass);

export default router;