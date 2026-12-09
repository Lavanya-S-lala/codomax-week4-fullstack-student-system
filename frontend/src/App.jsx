import { useCallback, useEffect, useMemo, useState } from "react";
import {
  checkHealth,
  createStudent,
  deleteStudent,
  fetchStudents,
  updateStudent,
} from "./api/studentApi.js";
import SearchFilterBar from "./components/SearchFilterBar.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const DEMO_FALLBACK_STUDENTS = [
  {
    id: 1,
    fullName: "Aarav Menon",
    rollNumber: "CS2026-01",
    email: "aarav.menon@example.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.85,
  },
  {
    id: 2,
    fullName: "Divya Ramesh",
    rollNumber: "IT2026-02",
    email: "divya.ramesh@example.edu",
    phone: "9845012345",
    department: "Information Technology",
    semester: 5,
    cgpa: 9.1,
  },
  {
    id: 3,
    fullName: "Karthik Subramanian",
    rollNumber: "AI2026-03",
    email: "karthik.s@example.edu",
    phone: "9789054321",
    department: "Artificial Intelligence & Data Science",
    semester: 4,
    cgpa: 8.4,
  },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [editingStudent, setEditingStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [apiStatus, setApiStatus] = useState({ state: "checking", label: "Checking API..." });
  const [loadError, setLoadError] = useState("");

  const loadData = useCallback(async () => {
    if (isDemoMode) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setLoadError("");
    try {
      const result = await fetchStudents({
        search: searchQuery,
        department: departmentFilter,
      });
      setStudents(result.data || []);
    } catch (err) {
      if (apiStatus.state === "offline") {
        setIsDemoMode(true);
        setStudents(DEMO_FALLBACK_STUDENTS);
        setLoadError("");
      } else {
        setLoadError(err.message || "Could not load students from backend.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, departmentFilter, isDemoMode, apiStatus.state]);

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus({ state: "connected", label: "API + MySQL Connected" }))
      .catch(() => {
        setApiStatus({ state: "offline", label: "Static Demo (API Offline)" });
        setIsDemoMode(true);
        setStudents(DEMO_FALLBACK_STUDENTS);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadData, 150);
    return () => clearTimeout(timer);
  }, [loadData]);

  const visibleStudents = useMemo(() => {
    if (!isDemoMode) return students;
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const deptMatch = departmentFilter === "ALL" || s.department === departmentFilter;
      const qMatch =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q);
      return deptMatch && qMatch;
    });
  }, [students, isDemoMode, searchQuery, departmentFilter]);

  const averageCgpa = useMemo(() => {
    if (visibleStudents.length === 0) return "0.00";
    const sum = visibleStudents.reduce((acc, s) => acc + Number(s.cgpa || 0), 0);
    return (sum / visibleStudents.length).toFixed(2);
  }, [visibleStudents]);

  async function handleSaveStudent(payload) {
    setIsSubmitting(true);
    try {
      if (isDemoMode) {
        if (editingStudent) {
          setStudents((prev) =>
            prev.map((s) => (s.id === editingStudent.id ? { ...s, ...payload } : s))
          );
          setEditingStudent(null);
        } else {
          setStudents((prev) => [{ id: Date.now(), ...payload }, ...prev]);
        }
        return;
      }
      if (editingStudent) {
        await updateStudent(editingStudent.id, payload);
        setEditingStudent(null);
      } else {
        await createStudent(payload);
      }
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteStudent(id) {
    setLoadError("");
    try {
      if (isDemoMode) {
        setStudents((prev) => prev.filter((s) => s.id !== id));
        if (editingStudent?.id === id) setEditingStudent(null);
        return;
      }
      await deleteStudent(id);
      if (editingStudent?.id === id) setEditingStudent(null);
      await loadData();
    } catch (err) {
      setLoadError(err.message || "Failed to delete student.");
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-content">
          <div>
            <p className="eyebrow">Full Stack React + Express + MySQL</p>
            <h1>Student Management System</h1>
          </div>

          <div className="stats-strip">
            <div className={`api-pill ${apiStatus.state}`}>{apiStatus.label}</div>
            <div className="stat-box">
              <span>Records</span>
              <strong>{visibleStudents.length}</strong>
            </div>
            <div className="stat-box">
              <span>Avg. CGPA</span>
              <strong>{averageCgpa}</strong>
            </div>
          </div>
        </div>
      </header>

      <main className="container main-layout">
        <StudentForm
          onSave={handleSaveStudent}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
          isSubmitting={isSubmitting}
        />

        <section className="panel directory-panel" aria-labelledby="directoryHeading">
          <div className="panel-header">
            <h2 id="directoryHeading">Student Directory</h2>
            <p className="panel-subtitle">
              Live CRUD &amp; search backed by Node.js, Express, and MySQL.
            </p>
          </div>

          <SearchFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            departmentFilter={departmentFilter}
            onDepartmentChange={setDepartmentFilter}
            totalCount={visibleStudents.length}
          />

          {loadError && (
            <p className="error-banner" role="alert">
              {loadError}
            </p>
          )}

          <StudentList
            students={visibleStudents}
            editingId={editingStudent?.id ?? null}
            onEdit={(student) => setEditingStudent(student)}
            onDelete={handleDeleteStudent}
            isLoading={isLoading}
          />
        </section>
      </main>
    </div>
  );
}
