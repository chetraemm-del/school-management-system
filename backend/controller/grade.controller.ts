import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Grade from "../models/grade.model.js";

const createGrade = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const doc = await Grade.create(req.body);

    res.status(201).json({
      success: true,
      message: "Grade created successfully",
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

const getAllGrades = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const docs = await Grade.find()
      .populate("student", "firstName lastName studentId")
      .populate("exam", "name date totalScore");

    res.status(200).json({
      success: true,
      message: "Grades retrieved successfully",
      result: docs,
    });
  } catch (error) {
    next(error);
  }
};

const getGradeById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid grade ID!",
      });
      return;
    }

    const doc = await Grade.findById(id)
      .populate("student", "firstName lastName studentId")
      .populate("exam", "name date totalScore");

    if (!doc) {
      res.status(404).json({
        success: false,
        error: "Grade not found!",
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

const updateGrade = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid grade ID!",
      });
      return;
    }

    const updatedDoc = await Grade.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true },
    )
      .populate("student", "firstName lastName studentId")
      .populate("exam", "name date totalScore");

    if (!updatedDoc) {
      res.status(404).json({
        success: false,
        error: "Grade not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Grade updated successfully",
      result: updatedDoc,
    });
  } catch (error) {
    next(error);
  }
};

const deleteGrade = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid grade ID!",
      });
      return;
    }

    const deletedDoc = await Grade.findByIdAndDelete(id);

    if (!deletedDoc) {
      res.status(404).json({
        success: false,
        error: "Grade not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Grade deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export {
  createGrade,
  getAllGrades,
  getGradeById,
  updateGrade,
  deleteGrade,
};
