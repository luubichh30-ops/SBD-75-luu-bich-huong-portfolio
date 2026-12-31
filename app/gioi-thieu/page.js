import AboutScrollEffects from "@/components/about/AboutScrollEffects";
import AboutHero from "@/components/about/AboutHero";
import CorePillars from "@/components/about/CorePillars";
import ProcessRail from "@/components/about/ProcessRail";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import SkillsInteractive from "@/components/about/SkillsInteractive";
import InterestsBoard from "@/components/about/InterestsBoard";
import AboutFaq from "@/components/about/AboutFaq";

export const metadata = {
  title: "Giới thiệu",
  description:
    "Giới thiệu về Lưu Bích Hương — sinh viên ngành Khoa học quản lý, Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội."
};

export default function GioiThieuPage() {
  return (
    <>
      <AboutScrollEffects />
      <AboutHero />
      <CorePillars />
      <ProcessRail />
      <JourneyTimeline />
      <SkillsInteractive />
      <InterestsBoard />
      <AboutFaq />
    </>
  );
}
