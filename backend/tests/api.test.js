import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

function createInMemoryRepository() {
  let nextId = 1;
  const rows = [];
  return {
    async ping() {
      return true;
    },
    async findAll({ search = "", department = "" } = {}) {
      const q = search.toLowerCase();
      return rows
        .filter((r) => {
          const deptMatch = !department || department === "ALL" || r.department === department;
          const qMatch =
            !q ||
            r.fullName.toLowerCase().includes(q) ||
            r.rollNumber.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q) ||
            r.department.toLowerCase().includes(q);
          return deptMatch && qMatch;
        })
        .sort((a, b) => b.id - a.id);
    },
    async findById(id) {
      return rows.find((r) => r.id === id) || null;
    },
    async create(student) {
      if (rows.some((r) => r.rollNumber === student.rollNumber || r.email === student.email)) {
        const err = new Error("Duplicate entry");
        err.statusCode = 409;
        throw err;
      }
      const created = { id: nextId++, ...student };
      rows.push(created);
      return created;
    },
    async update(id, student) {
      const idx = rows.findIndex((r) => r.id === id);
      if (idx === -1) return null;
      if (
        rows.some(
          (r) => r.id !== id && (r.rollNumber === student.rollNumber || r.email === student.email)
        )
      ) {
        const err = new Error("Duplicate entry");
        err.statusCode = 409;
        throw err;
      }
      rows[idx] = { id, ...student };
      return rows[idx];
    },
    async remove(id) {
      const idx = rows.findIndex((r) => r.id === id);
      if (idx === -1) return false;
      rows.splice(idx, 1);
      return true;
    },
  };
}

test("Full stack backend API endpoints work end-to-end", async () => {
  const app = createApp(createInMemoryRepository());
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  try {
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    const createRes = await fetch(`${base}/api/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Lavanya S",
        rollNumber: "CS2026-99",
        email: "lavanya.fs@example.edu",
        phone: "9876543210",
        department: "Computer Science",
        semester: 6,
        cgpa: 9.2,
      }),
    });
    assert.equal(createRes.status, 201);
    const { data: created } = await createRes.json();

    const searchRes = await fetch(`${base}/api/students?search=CS2026-99`);
    assert.equal(searchRes.status, 200);
    const searchJson = await searchRes.json();
    assert.equal(searchJson.count, 1);

    const putRes = await fetch(`${base}/api/students/${created.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Lavanya S",
        rollNumber: "CS2026-99",
        email: "lavanya.fs@example.edu",
        phone: "9876543210",
        department: "Computer Science",
        semester: 7,
        cgpa: 9.4,
      }),
    });
    assert.equal(putRes.status, 200);

    const delRes = await fetch(`${base}/api/students/${created.id}`, {
      method: "DELETE",
    });
    assert.equal(delRes.status, 200);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
