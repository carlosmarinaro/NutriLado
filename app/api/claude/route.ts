import { NextRequest, NextResponse } from "next/server";
import { generateWithSkill } from "@/lib/claude";
import { insertGeneration } from "@/lib/db";
import { z } from "zod";

const Schema = z.object({
  skill: z.string(),
  userInput: z.string(),
  type: z.string(),                // 'carousel' | 'thumbnail' | etc
  ideaId: z.number().optional(),
  maxTokens: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = Schema.parse(body);

    const result = await generateWithSkill({
      skill: parsed.skill,
      userInput: parsed.userInput,
      maxTokens: parsed.maxTokens,
    });

    // Guardar en historial
    const inserted = insertGeneration({
      type: parsed.type,
      idea_id: parsed.ideaId ?? null,
      skill_used: parsed.skill,
      input_json: JSON.stringify({ userInput: parsed.userInput }),
      output_json: JSON.stringify(result.json),
      status: "draft",
      notes: null,
    });

    return NextResponse.json({
      generationId: inserted.lastInsertRowid,
      output: result.json,
      usage: result.usage,
    });
  } catch (err: any) {
    console.error("[/api/claude]", err);
    return NextResponse.json(
      { error: err.message || "error" },
      { status: 500 },
    );
  }
}
