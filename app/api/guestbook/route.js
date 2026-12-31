import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/portfolioDb";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ entries: db.guestbook });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const author = String(body.author || "").trim().slice(0, 60);
    const role = String(body.role || "Khách ghé thăm").trim().slice(0, 80);
    const message = String(body.message || "").trim().slice(0, 400);

    if (!author || !message) {
      return NextResponse.json(
        { error: "Vui lòng nhập tên và lời nhắn của bạn." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const entry = {
      id: `gb-${Date.now()}`,
      author,
      role,
      message,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    db.guestbook.unshift(entry);
    await writeDb(db);

    return NextResponse.json({ entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể gửi lời nhắn lúc này." }, { status: 500 });
  }
}
