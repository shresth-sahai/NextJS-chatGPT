import { generateText } from "@/lib/openai";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { prompt, model } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await generateText(prompt, model);

    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}