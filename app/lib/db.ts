import Database from "better-sqlite3";
import { join } from "node:path";

const DB_PATH = process.env.DATABASE_PATH || join(process.cwd(), "db", "studio.db");

let dbInstance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!dbInstance) {
    dbInstance = new Database(DB_PATH);
    dbInstance.pragma("journal_mode = WAL");
    dbInstance.pragma("foreign_keys = ON");
  }
  return dbInstance;
}

// Helpers tipados de queries comunes
export interface Idea {
  id: number;
  topic: string;
  angle: string;
  hook: string | null;
  format_fit: string | null;
  evidence_strength: string | null;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Generation {
  id: number;
  type: string;
  idea_id: number | null;
  skill_used: string;
  input_json: string;
  output_json: string;
  status: string;
  notes: string | null;
  created_at: string;
}

export function insertGeneration(g: Omit<Generation, "id" | "created_at">) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO generations (type, idea_id, skill_used, input_json, output_json, status, notes)
    VALUES (@type, @idea_id, @skill_used, @input_json, @output_json, @status, @notes)
  `);
  return stmt.run(g);
}

export function listIdeas(filter?: { status?: string; format_fit?: string }) {
  const db = getDb();
  let sql = "SELECT * FROM ideas WHERE 1=1";
  const params: any[] = [];
  if (filter?.status) {
    sql += " AND status = ?";
    params.push(filter.status);
  }
  if (filter?.format_fit) {
    sql += " AND format_fit = ?";
    params.push(filter.format_fit);
  }
  sql += " ORDER BY created_at DESC";
  return db.prepare(sql).all(...params) as Idea[];
}

export function getRecentGenerations(type?: string, limit = 20) {
  const db = getDb();
  const sql = type
    ? "SELECT * FROM generations WHERE type = ? ORDER BY created_at DESC LIMIT ?"
    : "SELECT * FROM generations ORDER BY created_at DESC LIMIT ?";
  const params = type ? [type, limit] : [limit];
  return db.prepare(sql).all(...params) as Generation[];
}
