import { NextRequest, NextResponse } from "next/server";
import { renderToPng } from "@/lib/render";
import { z } from "zod";

const Schema = z.object({
  skill: z.string(),
  template: z.string(),
  width: z.number(),
  height: z.number(),
  data: z.record(z.any()),
  outputPath: z.string(),
  scale: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = Schema.parse(body);

    const publicPath = await renderToPng(parsed);

    return NextResponse.json({ url: publicPath });
  } catch (err: any) {
    console.error("[/api/render]", err);
    return NextResponse.json(
      { error: err.message || "error" },
      { status: 500 },
    );
  }
}
