import type { Request, Response, NextFunction } from "express";
import Teacher from "../models/teacher.model.js";
import { generateTeacherCode } from "./counter.controller.js";

const createTeacher = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const teacherData = req.body;
    const teacherCode = await generateTeacherCode();
    const newTeacher = new Teacher({ ...teacherData, teacherId: teacherCode });
    const savedTeacher = await newTeacher.save();
    res.status(201).json({
      success: true,
      message: "Teacher created successfully",
      result: savedTeacher,
    });
  } catch (error) {
    next(error);
  }
};
const getAllTeachers = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search as string;
    const querySearch: any = {};

    if (search) {
      querySearch.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { code: { $regex: search, $options: "i" } },
      ];
    }

    const teachers = await Teacher.find(querySearch)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    const totalTeachers = await Teacher.countDocuments(querySearch);
    const totalPages = Math.ceil(totalTeachers / limit);
    res.status(200).json({
      success: true,
      message: "Teachers retrieved successfully",
      result: teachers,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};
const getTeacherById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const teacherId = req.params.id;
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      res.status(404).json({
        success: false,
        error: "Teacher not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Teacher retrieved successfully",
      result: teacher,
    });
  } catch (error) {
    next(error);
  }
};
const updateTeacher = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const teacherId = req.params.id;
    const updatedTeacher = await Teacher.findByIdAndUpdate(
      teacherId,
      req.body,
      { new: true },
    );
    if (!updatedTeacher) {
      res.status(404).json({
        success: false,
        error: "Teacher not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Teacher updated successfully",
      result: updatedTeacher,
    });
  } catch (error) {
    next(error);
  }
};
const deleteTeacher = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const teacherId = req.params.id;
    const deletedTeacher = await Teacher.findByIdAndDelete(teacherId);
    if (!deletedTeacher) {
      res.status(404).json({
        success: false,
        error: "Teacher not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Teacher deleted successfully",
      result: deletedTeacher,
    });
  } catch (error) {
    next(error);
  }
};
export {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
};
