import express from "express"

import {
  createClassSubject, getAllClassSubjects,getClassSubjectById,updateClassSubject,deleteClassSubject
} from "../controller/classSubject.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/",restrict('admin'), createClassSubject);
router.get("/",restrict('admin', 'office', 'teacher'), getAllClassSubjects);
router.get("/:id",restrict('admin', 'office', 'teacher'), getClassSubjectById);
router.patch("/:id",restrict('admin'), updateClassSubject);
router.delete("/:id",restrict('admin'), deleteClassSubject);

export default router;