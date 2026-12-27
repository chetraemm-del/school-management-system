import type { Request, Response ,NextFunction} from "express";
import ClassSubject from "../models/classSubject.model.js";

const createClassSubject = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classSubjectData = await ClassSubject.create(req.body)
        res.status(201).json({
            success: true,
            message: "Class subject created successfully",
            result: classSubjectData,
        });
    }catch(error){
        next(error)
    }
}
const getAllClassSubjects = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classSubjects = await ClassSubject.find().populate("class", "name").populate("subject", "name").populate("teacher", "firstName lastName");
        res.status(200).json({
            success: true,
            message: "Class subjects retrieved successfully",
            result: classSubjects,
        });
    }catch(error){
        next(error)
    }
}
const getClassSubjectById = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const classSubjectId = req.params.id;
        const classSubject = await ClassSubject.findById(classSubjectId).populate("class", "name").populate("subject", "name").populate("teacher", "firstName lastName");
        if (!classSubject) {
            res.status(404).json({
                success: false,
                error: "Class subject not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Class subject retrieved successfully",
            result: classSubject,
        });
    }
    catch (error) {
        next(error)
    }
}

const updateClassSubject = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const id = req.params.id
        const newClassSubject = await ClassSubject.findByIdAndUpdate(id, req.body,{new : true, runValidators : true})
        if (!newClassSubject) {
      res.status(404).json({
        success: false,
        error: "Not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Class subject updated successfully",
      result: newClassSubject,
    });
    } catch (error) {
        next(error)
    }
}

const deleteClassSubject = async (
  req: Request,
  res: Response,
    next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;
    const deleteClassSubject = await ClassSubject.findByIdAndDelete(id);
    if (!deleteClassSubject) {
      res.status(404).json({
        success: false,
        error: "Not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
export {createClassSubject, getAllClassSubjects,getClassSubjectById,updateClassSubject,deleteClassSubject}