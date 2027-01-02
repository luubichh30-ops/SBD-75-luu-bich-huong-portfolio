import { NextResponse } from "next/server";
import { readDb, slugifyVietnamese, writeDb } from "@/lib/portfolioDb";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") || "").trim();
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  const db = await readDb();
  let list = db.projects;

  if (category && category !== "Tất cả") {
    list = list.filter((item) => item.category === category);
  }
  if (query) {
    list = list.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.tools.some((t) => t.toLowerCase().includes(query))
    );
  }

  return NextResponse.json({ projects: list, total: db.projects.length });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const moduleCode = String(body.moduleCode || "").trim();
    const category = String(body.category || "Kỹ năng & Dữ liệu số").trim();
    const summary = String(body.summary || "").trim();
    const process = String(body.process || "").trim();
    const outcome = String(body.outcome || "").trim();
    const toolsRaw = String(body.tools || "").trim();
    const coverImage = String(body.coverImage || "").trim();
    const pdfUrl = String(body.pdfUrl || "").trim();
    const pdfFileName = String(body.pdfFileName || "").trim();
    const pageCount = Number(body.pageCount) > 0 ? Number(body.pageCount) : undefined;

    if (!title || !summary) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ tiêu đề và tóm tắt bài tập." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const baseSlug = slugifyVietnamese(title) || `bai-tap-${Date.now()}`;
    let slug = baseSlug;
    let suffix = 2;
    while (db.projects.some((p) => p.slug === slug)) {
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    const themes = ["vermilion", "obsidian", "cream", "slate"];
    const nextIndex = String(db.projects.length + 1).padStart(2, "0");
    const tools = toolsRaw
      ? toolsRaw.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6)
      : ["Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo"];

    const created = {
      slug,
      index: nextIndex,
      ...(moduleCode ? { moduleCode } : { moduleCode: `Bài tập ${Number(nextIndex)} · Sản phẩm bổ sung` }),
      category,
      year: String(new Date().getFullYear()),
      title,
      summary,
      theme: themes[db.projects.length % themes.length],
      tools,
      process:
        process ||
        "Lập dàn ý theo mục tiêu môn học, triển khai thực hành và kiểm tra trình bày trên đa thiết bị.",
      outcome:
        outcome ||
        "Hoàn thiện bài tập chỉn chu, lưu trữ trực tuyến và sẵn sàng chia sẻ cùng giảng viên, bạn bè.",
      ...(coverImage ? { coverImage } : {}),
      ...(pdfUrl ? { pdfUrl } : {}),
      ...(pdfFileName ? { pdfFileName } : {}),
      ...(pageCount ? { pageCount } : {}),
      likes: 1,
      views: 1
    };

    db.projects.unshift(created);
    await writeDb(db);

    return NextResponse.json({ project: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể tạo bài tập mới." }, { status: 500 });
  }
}
