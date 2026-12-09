import dotenv from "dotenv";
import { createApp } from "./app.js";
import { createPool, verifyDatabaseConnection } from "./config/db.js";
import { createMySqlStudentRepository } from "./repositories/studentRepository.js";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);
const pool = createPool();
const repository = createMySqlStudentRepository(pool);
const app = createApp(repository);

async function start() {
  try {
    await verifyDatabaseConnection(pool);
    console.log("MySQL database connection verified.");
  } catch (err) {
    console.warn(
      `Warning: MySQL connection could not be verified at startup (${err.message}).`
    );
  }

  app.listen(PORT, () => {
    console.log(`Full Stack Student Management server listening on http://localhost:${PORT}`);
  });
}

start();
