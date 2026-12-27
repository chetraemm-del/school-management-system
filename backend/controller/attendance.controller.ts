import type { Request, Response, NextFunction } from "express";
import Attendance from "../models/attendance.model.js";

const createAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { class: classId, date, attendance } = req.body;

    const records = attendance.map(
      (item: { student: string; status: string }) => ({
        student: item.student,
        class: classId,
        date,
        status: item.status,
      }),
    );

    const docs = await Attendance.insertMany(records);

    res.status(201).json({
      success: true,
      message: "Attendance created successfully.",
      result: docs,
    });
  } catch (error) {
    next(error);
  }
};

const getAllAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const doc = await Attendance.find()
      .populate("student", "firstName lastName")
      .populate("class", "name grade section");
    res.status(200).json({
      success: true,
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

const getAttendanceById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;
    const doc = await Attendance.findById(id)
      .populate("student", "firstName lastName")
      .populate("class", "name grade section");
    if (!doc) {
      res.status(404).json({
        success: false,
        error: "attendance not found",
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

const updateAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;
    const newDoc = await Attendance.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!newDoc) {
      res.status(404).json({
        success: false,
        error: "attendance not found!",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "update attendance successfully.",
      result: newDoc,
    });
  } catch (error) {
    next(error);
  }
};

const deleteAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    const deleteDoc = await Attendance.findByIdAndDelete(id);

    if (!deleteDoc) {
      res.status(404).json({
        success: false,
        error: "Attendance not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Attendance deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export {
  createAttendance,
  getAllAttendance,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
};
