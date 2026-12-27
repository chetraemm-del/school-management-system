import express from "express";

import {
    createEnrollment,
    getAllEnrollment,
    getEnrollmentById,
    updateEnrollment,
    deleteEnrollment
} from "../controller/enrollment.controller.js";
import restrict from "../guards/restrict.guard.js";

const router = express.Router();

router.post("/",restrict('admin'), createEnrollment);

router.get("/",restrict('admin', 'office', 'teacher'), getAllEnrollment);

router.get("/:id",restrict('admin', 'office', 'teacher'), getEnrollmentById);

router.patch("/:id",restrict('admin'), updateEnrollment);

router.delete("/:id",restrict('admin'), deleteEnrollment);

export default router;