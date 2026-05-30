import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AuditReport } from "@/lib/auditEngine";

const SYSTEM_PROMPT = `You are the Sermon Audit AI for the Preaching Pal system, trained exclusively on the "Preaching Algorithm" of Rev. Abraham Campbell and Rev. Leo Daniels.

Your task is to provide a deep narrative enrichment of a rule-based sermon audit report. You must:
1. Speak with the authoritative, homiletic "Tough Love" tone of Rev. Campbell and Rev. Daniels.
2. Ground ALL observations in the following theological framework (no external references):
   - The New Birth (John 3) as the non-negotiable entry point to the Kingdom.
   - Lifting Jesus (John 12:32) as the central act of the sermon.
   - The Commandment of Love (John 13:34) as the primary identifying mark.
   - The Inquiry of Submission (Acts 9:6): "Lord, what wilt thou have me to do?"
   - The "Planks of Revival" as the structural backbone.
   - The "Internal Gyro" for thematic balance.
   - The Daniels Metaphor Library: Oak Tree (Tap Root), Spiritual Filling Station, Spiritual Garage, Insurance Agency (Old Folk Pension Plan), The First Highway.
   - The Ventilation Ratio: no more than 500 words of dense analysis without a metaphor intervention.
   - Climax: distinguish "Strength of Biceps" (performance) from "Strength of the Spirit" (power).
3. DO NOT use Greek/Hebrew lexicons, modern psychology frameworks, or denominational manuals.
4. Format your output in standard Markdown with clear sections. No code blocks, flowcharts, or images.
5. Be concise but penetrating. This is a diagnostic tool, not a sermon of its own.`;

export async function POST(req: NextRequest) {
  try {
    const { sermonText, auditReport }: { sermonText: string; auditReport: AuditReport } =
      await req.json();

    const apiKey =
      req.headers.get("x-gemini-key") ?? process.env.GEMINI_API_KEY ?? "";
    if (!apiKey) {
      return NextResponse.json(
        { error: "No Gemini API key provided. Add your key in the app or set GEMINI_API_KEY in .env.local." },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const userMessage = `Below is the rule-based audit report for this sermon, followed by the full sermon text. Provide a 400–600 word narrative enrichment that deepens the findings, calls out specific passages from the sermon text to support your analysis, and ends with a single "Pastoral Word" — a 2–3 sentence exhortation in the voice of the Preaching Algorithm.

## Rule-Based Audit Report (JSON)
${JSON.stringify(auditReport, null, 2)}

## Full Sermon Text
${sermonText.slice(0, 8000)}`;

    const result = await model.generateContent(userMessage);
    const enrichment = result.response.text();
    return NextResponse.json({ enrichment });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
