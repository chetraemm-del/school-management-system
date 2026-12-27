import express from "express";
import {
    createParent,
  getAllParents,
  getParentById,
  updateParent,
  deleteParent,
} from "../controller/parent.controller.js";
import restrict from "../guards/restrict.guard.js";
const router = express.Router();

router.get("/",restrict('admin', 'office'), getAllParents);
router.post("/",restrict('admin', 'office', 'teacher'), createParent);
router.get("/:id",restrict('admin', 'office', 'teacher'), getParentById);
router.patch("/:id",restrict('admin', 'office'), updateParent);
router.delete("/:id",restrict('admin', 'office'), deleteParent);
export default router;
