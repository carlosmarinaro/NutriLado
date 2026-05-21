import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname } from "node:path";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";

const UPLOAD_DIR = join(process.cwd(), "public", "uploads");

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "no file" }, { status: 400 });
    }

    if (!existsSync(UPLOAD_DIR)) {
      await mkdir(UPLOAD_DIR, { recursive: true });
    }

    const ext = extname(file.name) || ".jpg";
    const filename = `${randomUUID()}${ext}`;
    const fullPath = join(UPLOAD_DIR, filename);

    const buf = Buffer.from(await file.arrayBuffer());
    await writeFile(fullPath, buf);

    const db = getDb();
    const stmt = db.prepare(`
      INSERT INTO assets (filename, original_name, path, mime_type, tags)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      filename,
      file.name,
      `/uploads/${filename}`,
      file.type,
      JSON.stringify([]),
    );

    return NextResponse.json({
      id: result.lastInsertRowid,
      url: `/uploads/${filename}`,
      filename,
    });
  } catch (err: any) {
    console.error("[/api/upload]", err);
    return NextResponse.json(
      { error: err.message || "error" },
      { status: 500 },
    );
  }
}
