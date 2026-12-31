import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/portfolioDb";

export const dynamic = "force-dynamic";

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

export async function PATCH(_request, context) {
  const { slug } = await context.params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);

  if (!project) {
    return NextResponse.json({ error: "Không tìm thấy bài tập." }, { status: 404 });
  }

  project.likes = (project.likes || 0) + 1;
  await writeDb(db);

  return NextResponse.json({ project });
}
