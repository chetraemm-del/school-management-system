
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Exam from "../models/exam.model.js";

const createExam = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const doc = await Exam.create(req.body);

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

const getAllExam = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const docs = await Exam.find()
      .populate("class", "name grade section")
      .populate("subject", "name");

    res.status(200).json({
      success: true,
      message: "Exams retrieved successfully",
      result: docs,
    });
  } catch (error) {
    next(error);
  }
};

const getExamById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid exam ID!",
      });
      return;
    }

    const doc = await Exam.findById(id)
      .populate("class", "name grade section")
      .populate("subject", "name");

    if (!doc) {
      res.status(404).json({
        success: false,
        error: "Exam not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

const updateExam = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid exam ID!",
      });
      return;
    }

    const updateDoc = await Exam.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true },
    )
      .populate("class", "name grade section")
      .populate("subject", "name");

    if (!updateDoc) {
      res.status(404).json({
        success: false,
        error: "Exam not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      result: updateDoc,
    });
  } catch (error) {
    next(error);
  }
};

const deleteExam = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid exam ID!",
      });
      return;
    }

    const deleteDoc = await Exam.findByIdAndDelete(id);

    if (!deleteDoc) {
      res.status(404).json({
        success: false,
        error: "Exam not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Exam deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export {
  createExam,
  getAllExam,
  getExamById,
  updateExam,
  deleteExam,
};