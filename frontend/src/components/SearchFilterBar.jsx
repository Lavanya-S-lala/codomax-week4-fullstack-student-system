import { DEPARTMENTS } from "../utils/validation.js";

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  totalCount,
}) {
  return (
    <div className="search-bar">
      <div className="search-inputs">
        <div className="field-group">
          <label htmlFor="searchStudents" className="sr-only">
            Search students
          </label>
          <input
            id="searchStudents"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, roll number, email, or department..."
          />
        </div>

        <div className="field-group">
          <label htmlFor="departmentFilter" className="sr-only">
            Filter by department
          </label>
          <select
            id="departmentFilter"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="results-count">
        Showing <strong>{totalCount}</strong> matching student record(s)
      </p>
    </div>
  );
}
