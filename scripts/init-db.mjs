// Inicializa la DB SQLite leyendo db/schema.sql
import Database from "better-sqlite3";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

const DB_PATH = process.env.DATABASE_PATH || "./db/studio.db";
const SCHEMA_PATH = "./db/schema.sql";

const dir = dirname(DB_PATH);
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

const schema = readFileSync(SCHEMA_PATH, "utf8");
db.exec(schema);

console.log(`✓ DB inicializada en ${DB_PATH}`);
db.close();
