const calculatePercentage = (score: number, totalScore: number): number => {
  if (!Number.isFinite(score) || !Number.isFinite(totalScore)) {
    throw new Error("Score and total score must be valid numbers");
  }
  if (totalScore <= 0) {
    throw new Error("Total score must be greater than 0");
  }
  if (score < 0 || score > totalScore) {
    throw new Error("Score must be between 0 and total score");
  }
  if (score === 0) {
    return 0;
  }

  return (score / totalScore) * 100;
};

const calculateGrade = (
  percentage: number,
): "A" | "B" | "C" | "D" | "E" | "F" => {
    if (!Number.isFinite(percentage)) {
    throw new Error("Percentage must be a valid number");
  }
  if (percentage < 0 || percentage > 100) {
    throw new Error("Percentage must be between 0 and 100");
  }
  if (percentage >= 90) return "A";
  if (percentage >= 80) return "B";
  if (percentage >= 70) return "C";
  if (percentage >= 60) return "D";
  if (percentage >= 50) return "E";
  return "F";
};

const calculateAverage = (percentage: number[]): number => {
  if (percentage.length === 0) {
    return 0;
  }
  if (percentage.some((p) => p < 0 || p > 100)) {
    throw new Error("All percentages must be between 0 and 100");
  }
  if (percentage.some((p) => !Number.isFinite(p))) {
    throw new Error("All percentages must be valid numbers");
  }

  const total = percentage.reduce((sum, percentage) => sum + percentage, 0);

  return total / percentage.length;
};

const calculateAttendanceRate = (
  present: number,
  late: number,
  absent: number,
): number => {
  if (
    !Number.isFinite(present) ||
    !Number.isFinite(late) ||
    !Number.isFinite(absent)
  ) {
    throw new Error("Present, late, and absent counts must be valid numbers");
  }
  if (present < 0 || late < 0 || absent < 0) {
    throw new Error("Present, late, and absent counts must be non-negative");
  }

  const total = present + late + absent;
  if (total === 0) {
    return 0;
  }
  return ((present + late) / total) * 100;
};

const calculateAttendanceStatus = (
  attendanceRate: number,
): "Normal" | "Retake" | "Fail" => {
  if (!Number.isFinite(attendanceRate)) {
    throw new Error("Attendance rate must be a valid number");
  }
  if (attendanceRate < 0 || attendanceRate > 100) {
    throw new Error("Attendance rate must be between 0 and 100");
  }
  
  if (attendanceRate >= 80) return "Normal";
  if (attendanceRate >= 60) return "Retake";
  return "Fail";
};

const calculateFinalAcademicStatus = (
  gradeResult: "Pass" | "Fail",
  attendanceStatus: "Normal" | "Retake" | "Fail",
): "Pass" | "Retake" | "Fail" => {
  if (gradeResult === "Fail") {
    return "Fail";
  }
  if (attendanceStatus === "Fail") {
    return "Fail";
  }
  if (attendanceStatus === "Retake") {
    return "Retake";
  }

  return "Pass";
};
export {
  calculatePercentage,
  calculateGrade,
  calculateAverage,
  calculateAttendanceRate,
  calculateAttendanceStatus,
  calculateFinalAcademicStatus,
};
