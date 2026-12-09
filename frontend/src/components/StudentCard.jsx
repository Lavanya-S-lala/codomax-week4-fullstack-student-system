export default function StudentCard({ student, isEditing, onEdit, onDelete }) {
  return (
    <article className={`student-card ${isEditing ? "is-editing" : ""}`}>
      <div className="student-card-top">
        <div>
          <span className="roll-pill">{student.rollNumber}</span>
          <h3>{student.fullName}</h3>
          <p className="student-dept">{student.department}</p>
        </div>
        <div className="cgpa-box">
          <span>CGPA</span>
          <strong>{Number(student.cgpa).toFixed(2)}</strong>
        </div>
      </div>

      <dl className="student-meta">
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{student.phone}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>Sem {student.semester}</dd>
        </div>
      </dl>

      <div className="card-actions">
        <button type="button" className="btn btn-outline" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(student.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
