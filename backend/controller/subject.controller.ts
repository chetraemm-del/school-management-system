import type { Request, Response, NextFunction } from "express";
import Subject from "../models/subject.model.js";

const createSubject = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const savedSubject = await Subject.create(req.body);
    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      result: savedSubject,
    });
  } catch (error) {
    next(error);
  }
};

const getAllSubjects = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const subjects = await Subject.find();
    res.status(200).json({
      success: true,
      message: "Subjects retrieved successfully",
      result: subjects,
    });
  } catch (error) {
    next(error);
  }
};

const getSubjectById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const subjectId = req.params.id;
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      res.status(404).json({
        success: false,
        error: "Subject not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Subject retrieved successfully",
      result: subject,
    });
  } catch (error) {
    next(error);
  }
};

const updateSubject = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const subjectId = req.params.id;
    const updatedSubject = await Subject.findByIdAndUpdate(
      subjectId,
      req.body,
      { new: true, runValidators: true },
    );
    if (!updatedSubject) {
      res.status(404).json({
        success: false,
        error: "Subject not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      result: updatedSubject,
    });
  } catch (error) {
    next(error);
  }
};

const deleteSubject = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const subjectId = req.params.id;
      const deletedSubject = await Subject.findByIdAndDelete(subjectId);
        if (!deletedSubject) {
            res.status(404).json({
                success: false,
                error: "Subject not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Subject deleted successfully",
            result: deletedSubject,
        });
    } catch (error) {
        next(error);
    }
};

export {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
};
