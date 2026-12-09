export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Artificial Intelligence & Data Science",
];

export function validateStudentForm(values) {
  const errors = {};
  const fullName = String(values.fullName || "").trim();
  const rollNumber = String(values.rollNumber || "").trim().toUpperCase();
  const email = String(values.email || "").trim().toLowerCase();
  const phone = String(values.phone || "").trim();
  const department = String(values.department || "").trim();
  const semesterNum = Number(values.semester);
  const cgpaNum = Number(values.cgpa);

  if (fullName.length < 3) {
    errors.fullName = "Full name must be at least 3 characters.";
  }
  if (!/^[A-Z0-9-]{4,32}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 4-32 alphanumeric characters (e.g., CS2026-01).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone number must be exactly 10 digits.";
  }
  if (!department) {
    errors.department = "Please select a department.";
  }
  if (!Number.isInteger(semesterNum) || semesterNum < 1 || semesterNum > 8) {
    errors.semester = "Semester must be between 1 and 8.";
  }
  if (values.cgpa === "" || Number.isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
    errors.cgpa = "CGPA must be between 0.0 and 10.0.";
  }

  return errors;
}
