import { execFileSync } from "node:child_process";
import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dbPath = join(root, "prisma", "dev.db");
const sqlPath = join(root, "prisma", "schema.sql");

for (const path of [dbPath, `${dbPath}-journal`]) {
  if (existsSync(path)) unlinkSync(path);
}

const sql = execFileSync(
  "npx",
  ["prisma", "migrate", "diff", "--from-empty", "--to-schema-datamodel", "prisma/schema.prisma", "--script"],
  { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }
);

writeFileSync(sqlPath, sql);
execFileSync("sqlite3", [dbPath], { cwd: root, input: sql, stdio: ["pipe", "inherit", "inherit"] });
execFileSync("npx", ["prisma", "generate"], { cwd: root, stdio: "inherit" });
