import express from 'express'
import { uploadFile, removeFile } from '../controller/upload.controller.js'
import restrict from '../guards/restrict.guard.js'

const router = express.Router()
router.post("/", restrict("admin"), uploadFile)
router.delete("/:filename", restrict("admin"), removeFile)

export default router