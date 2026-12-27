import type { Request, Response, NextFunction } from "express";
import Class from "../models/class.model.js";

const createClass = async (
  req: Request,
  res: Response,
    next: NextFunction,
): Promise<void> => {
  try {
    const savedClass = await Class.create(req.body);
    res.status(201).json({
      success: true,
      message: "Class created successfully",
      result: savedClass,
    });
  } catch (error) {
    next(error);
  }
};

const getAllClasses = async (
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
                { name: { $regex: search, $options: "i" } },
                { grade: { $regex: search, $options: "i" } },
                { section: { $regex: search, $options: "i" } },
            ];
        }
        const classes = await Class.find(querySearch).skip(skip).limit(limit);
        res.status(200).json({
            success: true,
            message: "Classes retrieved successfully",
            result: classes,
        });
    }   catch (error) {
        next(error);
    }
};

const getClassById = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classId = req.params.id;
        const classData = await Class.findById(classId);
        if (!classData) {
            res.status(404).json({
                success: false,
                error: "Class not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Class retrieved successfully",
            result: classData,
        });
    } catch (error) {
        next(error);
    }
};

const updateClass = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classId = req.params.id;
        const updatedClass = await Class.findByIdAndUpdate(
            classId,
            req.body,
            { new: true, runValidators: true },
        );
        if (!updatedClass) {
            res.status(404).json({
                success: false,
                error: "Class not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Class updated successfully",
            result: updatedClass,
        });
    } catch (error) {
        next(error);
    }
};

const deleteClass = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classId = req.params.id;
        const deletedClass = await Class.findByIdAndDelete(classId);
        if (!deletedClass) {
            res.status(404).json({
                success: false,
                error: "Class not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Class deleted successfully",
            result: deletedClass,
        });
    } catch (error) {
        next(error);
    }
};

export {
  createClass,
  getAllClasses,
  getClassById,
  updateClass,
  deleteClass,
};