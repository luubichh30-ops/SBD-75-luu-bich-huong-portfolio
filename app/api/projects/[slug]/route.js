import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/portfolioDb";

export const dynamic = "force-dynamic";

const VALID_REACTIONS = new Set(["clear", "creative", "scientific"]);
const STUDENT_PIN = "25030713";

export async function GET(_request, context) {
  const { slug } = await context.params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);

  if (!project) {
    return NextResponse.json({ error: "Không tìm thấy bài tập." }, { status: 404 });
  }

  project.views = (project.views || 0) + 1;
  await writeDb(db);

  return NextResponse.json({ project });
}

export async function PATCH(request, context) {
  const { slug } = await context.params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);

  if (!project) {
    return NextResponse.json({ error: "Không tìm thấy bài tập." }, { status: 404 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  if (body.reaction && VALID_REACTIONS.has(body.reaction)) {
    if (!project.reactions || typeof project.reactions !== "object") {
      project.reactions = { clear: 0, creative: 0, scientific: 0 };
    }
    project.reactions[body.reaction] = (project.reactions[body.reaction] || 0) + 1;
  } else {
    project.likes = (project.likes || 0) + 1;
  }

  await writeDb(db);
  return NextResponse.json({ project });
}

export async function PUT(request, context) {
  try {
    const { slug } = await context.params;
    const body = await request.json();
    if (String(body.pin || "").trim() !== STUDENT_PIN) {
      return NextResponse.json({ error: "Mã xác nhận (MSSV) không đúng." }, { status: 403 });
    }

    const db = await readDb();
    const project = db.projects.find((item) => item.slug === slug);
    if (!project) {
      return NextResponse.json({ error: "Không tìm thấy bài tập." }, { status: 404 });
    }

    if (body.title && String(body.title).trim()) project.title = String(body.title).trim();
    if (typeof body.moduleCode === "string") project.moduleCode = body.moduleCode.trim();
    if (body.category && String(body.category).trim()) project.category = String(body.category).trim();
    if (body.summary && String(body.summary).trim()) project.summary = String(body.summary).trim();
    if (typeof body.process === "string" && body.process.trim()) project.process = body.process.trim();
    if (typeof body.outcome === "string" && body.outcome.trim()) project.outcome = body.outcome.trim();
    if (typeof body.tools === "string") {
      const parsedTools = body.tools.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6);
      if (parsedTools.length) project.tools = parsedTools;
    }

    await writeDb(db);
    return NextResponse.json({ project });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật bài tập." }, { status: 500 });
  }
}

export async function DELETE(request, context) {
  try {
    const { slug } = await context.params;
    const body = await request.json().catch(() => ({}));
    if (String(body.pin || "").trim() !== STUDENT_PIN) {
      return NextResponse.json({ error: "Mã xác nhận (MSSV) không đúng." }, { status: 403 });
    }

    const db = await readDb();
    const idx = db.projects.findIndex((item) => item.slug === slug);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy bài tập." }, { status: 404 });
    }

    const [removed] = db.projects.splice(idx, 1);
    await writeDb(db);
    return NextResponse.json({ removedSlug: removed.slug });
  } catch {
    return NextResponse.json({ error: "Không thể xóa bài tập." }, { status: 500 });
  }
}
