import WorksShowcase from "@/components/WorksShowcase";

export const metadata = {
  title: "Dự án"
};

export default function DuAnPage() {
  return (
    <div className="page-start">
      <WorksShowcase showViewAllLink={false} allowCreate />
    </div>
  );
}
