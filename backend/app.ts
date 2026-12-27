import express from "express";
import handleError from "./helper/errorHandler.js";
import studentRoutes from "./routes/student.route.js";
import parentRoutes from "./routes/parent.route.js";
import teacherRoutes from "./routes/teacher.route.js";
import subjectRoutes from "./routes/subject.route.js";
import classRoutes from "./routes/class.route.js";
import classSubjectRoutes from "./routes/classSubject.route.js";
import enrollmentRoutes from "./routes/enrollment.route.js";
import attendanceRoute from "./routes/attendance.route.js";
import userRoute from "./routes/user.route.js";
import authRoute from "./routes/auth.route.js";
import uploadRoute from "./routes/upload.route.js";
import examRoute from "./routes/exam.route.js";
import gradeRoute from "./routes/grade.route.js";
const app = express();
app.use(express.json());
import cors from "cors";
import authGuard from "./guards/auth.guard.js";

const allowedOrigins = [
  process.env.LOCAL_DOMAIN,
  process.env.CLIENT_DOMAIN,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    exposedHeaders: ["Content-Type", "Authorization", "set-Cookie"],
  }),
);
app.get("/", (req, res) => {
  res.send("Server is live!");
});
app.use("/api/student",authGuard, studentRoutes);
app.use("/api/parent",authGuard, parentRoutes);
app.use("/api/teacher",authGuard, teacherRoutes);
app.use("/api/subject",authGuard, subjectRoutes);
app.use("/api/class",authGuard, classRoutes);
app.use("/api/classSubject",authGuard, classSubjectRoutes);
app.use("/api/enrollment",authGuard, enrollmentRoutes);
app.use("/api/attendance",authGuard, attendanceRoute);
app.use("/api/auth", authRoute);
app.use("/api/user",authGuard, userRoute);
app.use("/api/upload",authGuard, uploadRoute);
app.use("/api/exam",authGuard, examRoute);
app.use("/api/grade",authGuard, gradeRoute);
app.use(handleError);
export default app;
