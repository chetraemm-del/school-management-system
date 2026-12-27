import type { Request, Response, NextFunction } from "express";
import type { QueryFilter } from "mongoose";
import Student from "../models/student.model.js";
import {generateCode} from "./counter.controller.js";

const createStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const studentData = req.body;
    const generatedStudentId = await generateCode();
    const student = await Student.create({
      ...studentData,
      studentId: generatedStudentId,
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

export default createStudent;

const getAllStudents = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search as string;

    const querySearch: QueryFilter<any> = {};

    if (search) {
      querySearch.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { studentId: { $regex: search, $options: "i" } },
      ];
    }
    const students = await Student.find(querySearch)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }).populate("parent", "name phone relationship");
    const totalStudents = await Student.countDocuments(querySearch);
    const totalPages = Math.ceil(totalStudents / limit);
    res.status(200).json({
      success: true,
      message: "Students retrieved successfully",
      result: students,
      totalPages: totalPages,
    });
  } catch (error) {
    next(error);
  }
};

const getStudentById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const studentId = req.params.id;
    const student = await Student.findById(studentId).populate("parent", "name phone relationship");
    if (!student) {
      res.status(404).json({
        success: false,
        error: "Student not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Student retrieved successfully",
      result: student,
    });
  } catch (error) {
    next(error);
  }
};

const updateStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const studentId = req.params.id;
    const updatedData = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      updatedData,
      { new: true, runValidators: true },
    );
    if (!updatedStudent) {
      res.status(404).json({
        success: false,
        error: "Student not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      result: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};
const deleteStudent = async (
  req: Request,
  res: Response,
    next: NextFunction,
): Promise<void> => {
  try {
    const studentId = req.params.id;
    const deletedStudent = await Student.findByIdAndDelete(studentId);
    if (!deletedStudent) {
      res.status(404).json({
        success: false,
        error: "Student not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
export { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };
