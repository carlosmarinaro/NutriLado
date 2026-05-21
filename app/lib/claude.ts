import Anthropic from "@anthropic-ai/sdk";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

const SKILLS_DIR = join(process.cwd(), "skills");
const BRAND_DIR = join(process.cwd(), "brand");

/**
 * Lee una Skill y la combina con el brand-system como system prompt.
 * Patrón: brand-system define IDENTIDAD, skill define LÓGICA de la pieza.
 */
function loadSystemContext(skillName: string): string {
  const brandSystem = readFileSync(
    join(BRAND_DIR, "brand-system.md"),
    "utf8",
  );
  const skillMd = readFileSync(
    join(SKILLS_DIR, skillName, "SKILL.md"),
    "utf8",
  );

  return `Sos el asistente editorial y de diseño de un proyecto personal de divulgación científica de nutrición.

Tu trabajo es generar contenido siguiendo ESTRICTAMENTE dos documentos:

============================================================
DOCUMENTO 1 — BRAND SYSTEM (identidad visual y editorial)
============================================================

${brandSystem}

============================================================
DOCUMENTO 2 — SKILL: ${skillName}
============================================================

${skillMd}

============================================================
REGLAS GLOBALES
============================================================

1. Respondé SIEMPRE con un JSON válido siguiendo la forma especificada en la Skill. Sin markdown alrededor, sin texto adicional fuera del JSON.
2. Si una afirmación no está respaldada por evidencia concreta que conozcas, marcala como tal o omitila. NO inventes citas, autores, DOIs ni estudios.
3. Si te falta información para producir bien, devolvé un JSON con campo "needs_clarification": ["preguntas concretas"].
4. Aplicá la voz editorial del brand-system. Si está en placeholders, usá voz neutra-rigurosa hasta que se defina.
5. Anti-patterns son no negociables: lo que dice "NUNCA" en el brand o la skill, no se hace.`;
}

export interface GenerateOptions {
  skill: string;
  userInput: string;
  maxTokens?: number;
}

export interface GenerateResult {
  json: any;
  raw: string;
  usage: { input_tokens: number; output_tokens: number };
}

/**
 * Invoca Claude con una Skill específica y retorna el JSON parseado.
 */
export async function generateWithSkill(
  opts: GenerateOptions,
): Promise<GenerateResult> {
  const { skill, userInput, maxTokens = 4096 } = opts;

  const skillPath = join(SKILLS_DIR, skill, "SKILL.md");
  if (!existsSync(skillPath)) {
    throw new Error(`Skill no encontrada: ${skill}`);
  }

  const system = loadSystemContext(skill);

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages: [
      {
        role: "user",
        content: userInput,
      },
    ],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Claude no devolvió texto");
  }

  const raw = textBlock.text;

  // Intentar parsear como JSON
  let json: any;
  try {
    // Limpiar posibles fences accidentales
    const cleaned = raw
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    json = JSON.parse(cleaned);
  } catch (e) {
    throw new Error(
      `Claude devolvió JSON inválido. Raw: ${raw.slice(0, 200)}...`,
    );
  }

  return {
    json,
    raw,
    usage: {
      input_tokens: response.usage.input_tokens,
      output_tokens: response.usage.output_tokens,
    },
  };
}
