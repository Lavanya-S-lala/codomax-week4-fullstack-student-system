import test from "node:test";
import assert from "node:assert/strict";
import { validateStudentForm } from "../src/utils/validation.js";

test("frontend validation accepts valid student input", () => {
  const errors = validateStudentForm({
    fullName: "Lavanya S",
    rollNumber: "CS2026-01",
    email: "lavanya@example.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: "6",
    cgpa: "9.2",
  });
  assert.deepEqual(errors, {});
});

test("frontend validation rejects invalid input", () => {
  const errors = validateStudentForm({
    fullName: "A",
    rollNumber: "1",
    email: "bad",
    phone: "123",
    department: "",
    semester: "12",
    cgpa: "15",
  });
  assert.equal(Object.keys(errors).length, 7);
});
