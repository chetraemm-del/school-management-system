import type { Request, Response, NextFunction } from "express";
import Parent from "../models/parent.models.js";

const createParent = async (
  req: Request,
  res: Response,
    next: NextFunction,
): Promise<void> => {
  try {
    const parentData = req.body;
    const newParent = new Parent(parentData);
    const savedParent = await newParent.save();
    res.status(201).json({
        success: true,
        message: "Parent created successfully",
        result: savedParent,
    });
  } catch (error) {
    next(error);
  }
};

const getAllParents = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const parents = await Parent.find();
    res.status(200).json({
      success: true,
      message: "Parents retrieved successfully",
      result: parents,
    });
  } catch (error) {
    next(error);
  }
};

const getParentById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const parentId = req.params.id;
    const parent = await Parent.findById(parentId);
    if (!parent) {
      res.status(404).json({
        success: false,
        error: "Parent not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Parent retrieved successfully",
      result: parent,
    });
  } catch (error) {
    next(error);
  }
};

const updateParent = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const parentId = req.params.id;
    const updatedData = req.body;
    const updatedParent = await Parent.findByIdAndUpdate(
      parentId,
      updatedData,
      { new: true, runValidators: true },
    );
    if (!updatedParent) {
      res.status(404).json({
        success: false,
        error: "Parent not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Parent updated successfully",
      result: updatedParent,
    });
  } catch (error) {
    next(error);
  }
};

const deleteParent = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const parentId = req.params.id;
    const deletedParent = await Parent.findByIdAndDelete(parentId);
    if (!deletedParent) {
      res.status(404).json({
        success: false,
        updatedParent: "Parent not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Parent deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export { createParent, getAllParents, getParentById, updateParent, deleteParent };
