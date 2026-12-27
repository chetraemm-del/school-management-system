
import type { Request, Response, NextFunction } from "express";
import Enrollment from "../models/enrollment.model.js";

const createEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const doc = await Enrollment.create(req.body);

        res.status(201).json({
            success: true,
            message: "Enrollment created successfully.",
            result: doc
        });
    } catch (error) {
        next(error);
    }
};

const getAllEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const doc = await Enrollment.find()
            .populate("class", "academicYear").populate('student' , 'firstName lastName');

        res.status(200).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error);
    }
};

const getEnrollmentById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id;

        const doc = await Enrollment.findById(id)
            .populate("class", "academicYear");

        if (!doc) {
            res.status(404).json({
                success: false,
                error: "Enrollment not found!"
            });
            return;
        }

        res.status(200).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error);
    }
};

const updateEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id;

        const newDoc = await Enrollment.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!newDoc) {
            res.status(404).json({
                success: false,
                error: "Enrollment not found!"
            });
            return;
        }

        res.status(200).json({
            success: true,
            result: newDoc
        });
    } catch (error) {
        next(error);
    }
};

const deleteEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id;

        const deleteDoc = await Enrollment.findByIdAndDelete(id);

        if (!deleteDoc) {
            res.status(404).json({
                success: false,
                error: "Enrollment not found!"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Enrollment deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};

export {
    createEnrollment,
    getAllEnrollment,
    getEnrollmentById,
    updateEnrollment,
    deleteEnrollment
};