import express  from "express";
import {
  findAllUsers,
  findOneUser,
  updateUser,
  removeUser,}
from "../controller/user.controller.js"

const router = express.Router();

router.route("/").get(findAllUsers);

router.route("/:id").get(findOneUser).patch(updateUser).delete(removeUser);

export default router;
