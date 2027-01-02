import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { readDb } from "@/lib/portfolioDb";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { slug } = await params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);

  if (!project || !project.pdfUrl) {
    return NextResponse.json({ error: "Không tìm thấy tệp PDF." }, { status: 404 });
  }

  const fileName = project.pdfFileName || `${project.slug}.pdf`;
  const { searchParams } = new URL(request.url);
  const isDownload = searchParams.get("download") === "1";
  const dispositionType = isDownload ? "attachment" : "inline";
  const encodedName = encodeURIComponent(fileName);
  const asciiFallback = fileName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^\x20-\x7E]/g, "");

  let bytes;
  if (project.pdfUrl.startsWith("data:application/pdf;base64,")) {
    const b64 = project.pdfUrl.slice("data:application/pdf;base64,".length);
    bytes = Buffer.from(b64, "base64");
  } else {
    const cleanRel = decodeURIComponent(project.pdfUrl.replace(/^\/+/, ""));
    const absPath = path.join(process.cwd(), "public", cleanRel.replace(/^public[\\/]/, ""));
    try {
      bytes = await fs.readFile(absPath);
    } catch {
      return NextResponse.json({ error: "Không đọc được tệp PDF trên máy chủ." }, { status: 404 });
    }
  }

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${dispositionType}; filename="${asciiFallback}"; filename*=UTF-8''${encodedName}`,
      "Cache-Control": "public, max-age=0, must-revalidate"
    }
  });
}
