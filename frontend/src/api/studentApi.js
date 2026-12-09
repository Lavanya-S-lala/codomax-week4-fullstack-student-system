const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = Array.isArray(payload.details) ? ` ${payload.details.join(" ")}` : "";
    throw new Error((payload.error || "Request failed.") + details);
  }
  return payload;
}

export function checkHealth() {
  return request("/api/health");
}

export function fetchStudents({ search = "", department = "ALL" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (department && department !== "ALL") params.set("department", department);
  const query = params.toString() ? `?${params.toString()}` : "";
  return request(`/api/students${query}`);
}

export function createStudent(student) {
  return request("/api/students", {
    method: "POST",
    body: JSON.stringify(student),
  });
}

export function updateStudent(id, student) {
  return request(`/api/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(student),
  });
}

export function deleteStudent(id) {
  return request(`/api/students/${id}`, {
    method: "DELETE",
  });
}
