import { NextResponse } from "next/server";
import { db } from "@/config/db";
import { SessionChatTable } from "@/config/schema";
import { v4 as uuidv4 } from "uuid";
import { eq } from "drizzle-orm";

// POST: Save session data
export async function POST(req) {
  try {
    const body = await req.json();
    const { notes, selectedDoctor } = body;

    const sessionId = uuidv4();

    await db.insert(SessionChatTable).values({
      sessionId,
      userId: "demo-user-id", // replace later with real user
      message: notes,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ sessionId });
  } catch (error) {
    console.error("Error in POST /session-chat:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ✅ GET: Fetch session data
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    const result = await db
      .select()
      .from(SessionChatTable)
      .where(eq(SessionChatTable.sessionId, sessionId));

    if (!result.length) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error("Error in GET /session-chat:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
