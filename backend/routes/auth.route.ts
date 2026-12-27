import express from "express";
import { me, signout, signup, sigin } from "../controller/auth.controller.js";
import restrict from "../guards/restrict.guard.js";
import authGuard from "../guards/auth.guard.js";

const router = express.Router();

router.post("/signup", authGuard, restrict("admin"), signup);
router.post("/signin", sigin);
router.get(
  "/signout",
  authGuard,
  restrict("admin", "teacher", "office", "librarian"),
  signout,
);
router.get(
  "/me",
  authGuard,
  restrict("admin", "teacher", "office", "librarian"),
  me,
);

export default router;
