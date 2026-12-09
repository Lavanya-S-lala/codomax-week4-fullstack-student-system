import StudentCard from "./StudentCard.jsx";

export default function StudentList({ students, editingId, onEdit, onDelete, isLoading }) {
  if (isLoading) {
    return (
      <div className="empty-state">
        <h3>Loading students...</h3>
        <p>Fetching records from the backend API.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>No student records found</h3>
        <p>Register a new student or adjust your search filter.</p>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          isEditing={student.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
