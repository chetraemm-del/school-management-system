import type { Request, Response } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";

const diskStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const folderPath = path.join(__dirname, "../upload");
        fs.mkdirSync(folderPath, { recursive: true });
        cb(null, folderPath);
    },

    filename: (req, file, cb) => {
        const extName = path.extname(file.originalname);
        const filename = Date.now() + extName;
        cb(null, filename);
    },
});

const fileFilter: multer.Options["fileFilter"] = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "image/gif",
        "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
        return;
    }

    cb(new Error("Only JPEG, PNG, JPG, GIF and WEBP are allowed") as any, false);
};

const upload = multer({
    storage: diskStorage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});

export const uploadFile = (req: Request, res: Response): void => {
    upload.single("imageUrl")(req, res, (err: unknown) => {
        if (err) {
            const message =
                err instanceof Error ? err.message : "Upload failed";

            res.status(400).json({
                success: false,
                error: message,
            });
            return;
        }

        if (!req.file) {
            res.status(400).json({
                success: false,
                error: "No file provided!",
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Image upload successfully!",
            filename: req.file.filename,
        });
    });
};

export const removeFile = (req: Request, res: Response): void => {
    try {
        const imageUrl = Array.isArray(req.params.imageUrl)
            ? req.params.imageUrl[0]
            : req.params.imageUrl;

        if (!imageUrl || path.basename(imageUrl) !== imageUrl) {
            res.status(400).json({
                success: false,
                error: "Invalid image filename!",
            });
            return;
        }

        const imagePath = path.join(__dirname, "../upload", imageUrl);

        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);

            res.status(200).json({
                success: true,
                message: "Image delete successfully!",
            });
        } else {
            res.status(404).json({
                success: false,
                error: "Image not found!",
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Error while deleting image!",
        });
    }
};