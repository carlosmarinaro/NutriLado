import { NextRequest, NextResponse } from "next/server";
import { pubmedSearch } from "@/lib/pubmed";
import { z } from "zod";

const Schema = z.object({
  query: z.string(),
  maxResults: z.number().optional(),
  publicationTypes: z.array(z.string()).optional(),
  yearsBack: z.number().optional(),
  humansOnly: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = Schema.parse(body);

    const articles = await pubmedSearch(parsed);

    return NextResponse.json({ articles });
  } catch (err: any) {
    console.error("[/api/pubmed]", err);
    return NextResponse.json(
      { error: err.message || "error" },
      { status: 500 },
    );
  }
}
