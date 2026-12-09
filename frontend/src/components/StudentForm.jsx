import { useEffect, useState } from "react";
import { DEPARTMENTS, validateStudentForm } from "../utils/validation.js";

const INITIAL_FORM = {
  fullName: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  semester: "1",
  cgpa: "",
};

export default function StudentForm({ onSave, editingStudent, onCancelEdit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        fullName: editingStudent.fullName,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        semester: String(editingStudent.semester),
        cgpa: String(editingStudent.cgpa),
      });
      setErrors({});
      setServerError("");
      setStatusMessage("");
    } else {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
    setStatusMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateStudentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      fullName: formData.fullName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      semester: Number(formData.semester),
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
    };

    try {
      await onSave(payload);
      setStatusMessage(
        editingStudent
          ? `Updated ${payload.fullName} in database.`
          : `Registered ${payload.fullName} successfully.`
      );
      if (!editingStudent) setFormData(INITIAL_FORM);
      setErrors({});
      setServerError("");
    } catch (err) {
      setServerError(err.message || "Failed to save student.");
    }
  }

  return (
    <section className="panel form-panel" aria-labelledby="formHeading">
      <div className="panel-header">
        <h2 id="formHeading">
          {editingStudent ? "Edit Student Record" : "Register New Student"}
        </h2>
        <p className="panel-subtitle">
          {editingStudent
            ? `Updating ${editingStudent.rollNumber}`
            : "Connected to Express + MySQL REST API"}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="field-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g., Lavanya S"
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="form-row">
          <div className="field-group">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="CS2026-04"
            />
            {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="phone">Phone (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="department">Department *</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <span className="error-text">{errors.department}</span>}
        </div>

        <div className="form-row">
          <div className="field-group">
            <label htmlFor="semester">Semester (1–8) *</label>
            <input
              id="semester"
              name="semester"
              type="number"
              min="1"
              max="8"
              value={formData.semester}
              onChange={handleChange}
            />
            {errors.semester && <span className="error-text">{errors.semester}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="cgpa">CGPA (0–10) *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
              placeholder="9.10"
            />
            {errors.cgpa && <span className="error-text">{errors.cgpa}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : editingStudent
              ? "Save Changes"
              : "Register Student"}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>

        {serverError && (
          <p className="error-banner" role="alert">
            {serverError}
          </p>
        )}
        {statusMessage && (
          <p className="status-banner" role="status">
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
}
