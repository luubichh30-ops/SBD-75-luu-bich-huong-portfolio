import { notFound } from "next/navigation";
import { readDb, writeDb } from "@/lib/portfolioDb";
import TiltCard from "@/components/TiltCard";
import TransitionLink from "@/components/TransitionLink";
import ProjectLikeButton from "@/components/ProjectLikeButton";
import RichHighlightText from "@/components/RichHighlightText";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);
  if (!project) return { title: "Không tìm thấy bài tập" };
  return {
    title: project.title,
    description: project.summary
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const index = db.projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = db.projects[index];
  project.views = (project.views || 0) + 1;
  await writeDb(db);

  const nextProject = db.projects[(index + 1) % db.projects.length];

  return (
    <article className="section page-start project-detail-page">
      <div className="container">
        <div className="project-detail-nav" data-reveal="down">
          <TransitionLink className="about-inline-link mono" href="/du-an/">
            ← Quay lại danh sách Dự án
          </TransitionLink>
          <div className="project-detail-stats">
            <span className="pill-tag mono">{project.views} lượt xem</span>
            <ProjectLikeButton slug={project.slug} initialLikes={project.likes || 0} />
          </div>
        </div>

        <header className="project-detail-header">
          <div className="about-kicker-row" data-reveal="left">
            <span className="pill-tag mono">
              {project.moduleCode || `Bài tập ${project.index}`}
            </span>
            <span className="about-school-chip mono">
              {project.category} · {project.year}
              {project.pageCount ? ` · ${project.pageCount} trang PDF` : ""}
            </span>
          </div>
          <h1 className="about-display" data-reveal="blur" style={{ "--reveal-delay": "80ms" }}>{project.title}</h1>
          <p className="about-lead" data-reveal="up" style={{ "--reveal-delay": "150ms" }}><RichHighlightText text={project.summary} /></p>
          <p className="project-student-meta mono" data-reveal="up" style={{ "--reveal-delay": "180ms" }}>
            Sinh viên thực hiện: Lưu Bích Hương · MSSV: 25030713 · Lớp QHX3 · Học phần VNU1001
          </p>
          <ul className="work-tools" aria-label="Công cụ sử dụng" data-reveal="right" style={{ "--reveal-delay": "210ms" }}>
            {project.tools.map((tool) => (
              <li key={tool} className="mono work-tool-chip">
                {tool}
              </li>
            ))}
          </ul>

          {project.pdfUrl ? (
            <div className="project-pdf-actions" data-reveal="up" style={{ "--reveal-delay": "240ms" }}>
              <a
                href={project.pdfUrl}
                download={project.pdfFileName || true}
                className="btn-pill btn-pill-accent"
              >
                <span>Tải tệp PDF bài tập xuống</span>
                <span className="pill-arrow" aria-hidden="true">↓</span>
              </a>
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-dark"
              >
                <span>Mở PDF trong tab mới</span>
                <span className="pill-arrow pill-arrow-white" aria-hidden="true">↗</span>
              </a>
            </div>
          ) : null}
        </header>

        <div className="goals-grid project-detail-cards">
          <TiltCard className="goal-card goal-card-light" reveal="left" revealDelay={80}>
            <div className="card-top">
              <span className="pill-tag mono">Quy trình thực hiện</span>
            </div>
            <h2 className="goal-title">Cách triển khai bài tập</h2>
            <p className="goal-copy"><RichHighlightText text={project.process} /></p>
          </TiltCard>

          <TiltCard className="goal-card goal-card-dark" reveal="right" revealDelay={180}>
            <div className="card-top">
              <span className="pill-tag pill-tag-dark mono">Kết quả &amp; Bài học</span>
            </div>
            <h2 className="goal-title">Giá trị đạt được</h2>
            <p className="goal-copy"><RichHighlightText text={project.outcome} /></p>
          </TiltCard>
        </div>

        {project.pdfUrl ? (
          <section className="project-pdf-section" aria-label="Xem trực tiếp tệp PDF bài tập" data-reveal="up">
            <div className="project-pdf-bar">
              <div>
                <p className="section-tag mono">Tệp bài làm gốc (nguyên bản PDF)</p>
                <h2 className="project-pdf-title">{project.pdfFileName || project.title}</h2>
              </div>
              <a
                href={project.pdfUrl}
                download={project.pdfFileName || true}
                className="pdf-download-btn mono"
              >
                Tải xuống PDF ({project.pageCount || ""} trang) ↓
              </a>
            </div>
            <iframe
              src={project.pdfUrl}
              title={`Xem trực tiếp ${project.title}`}
              className="project-pdf-frame"
            />
          </section>
        ) : null}

        {nextProject && nextProject.slug !== project.slug ? (
          <div className="next-project-bar" data-reveal="zoom">
            <div>
              <p className="section-tag mono">Bài tập tiếp theo</p>
              <p className="next-project-title">{nextProject.title}</p>
            </div>
            <TransitionLink className="btn-pill btn-pill-accent" href={`/du-an/${nextProject.slug}`}>
              <span>Đọc tiếp</span>
              <span className="pill-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        ) : null}
      </div>
    </article>
  );
}
