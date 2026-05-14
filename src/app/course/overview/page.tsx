import { BookOpen, ChartColumnBig, Files, GraduationCap, Users } from "lucide-react";
import Link from "next/link";
import { type ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const modules = [
  {
    id: "qualitative-basics",
    title: "Qualitative Basics",
    lessons: ["Thiết kế phỏng vấn", "Điều phối focus group", "Mã hóa và phân tích chủ đề"],
    color: "bg-accent",
  },
  {
    id: "survey-design",
    title: "Survey Design",
    lessons: ["Cấu trúc bảng hỏi", "Chiến lược chọn mẫu", "Độ tin cậy và tính hợp lệ"],
    color: "bg-secondary",
  },
  {
    id: "desk-research",
    title: "Desk Research",
    lessons: ["Đánh giá nguồn", "Tổng hợp tài liệu", "Lập bản đồ bằng chứng"],
    color: "bg-tertiary",
  },
  {
    id: "data-storytelling",
    title: "Data Storytelling",
    lessons: ["Khung kể chuyện", "Trực quan insight", "Tóm tắt cho quyết định"],
    color: "bg-quaternary",
  },
  {
    id: "policy-evaluation",
    title: "Policy Evaluation",
    lessons: ["Theory of change", "Đo lường tác động", "Đánh giá triển khai"],
    color: "bg-accent",
  },
] as const;

export default function CourseOverviewPage() {
  return (
    <div className="bg-background text-foreground">
      <main>
        <section className="container-playful py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Card className="radius-blob-speech p-8 md:p-10" variant="featured">
              <Badge variant="quaternary" className="mb-4">
                Tổng Quan Khóa Học
              </Badge>
              <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">CIO Academy: Thành Thạo Phương Pháp Nghiên Cứu</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                5 khóa học thực hành giúp bạn làm chủ quy trình thu thập, phân tích và truyền đạt bằng chứng.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <InfoChip icon={<Users size={16} strokeWidth={2.5} />} text="5.200+ học viên" />
                <InfoChip icon={<BookOpen size={16} strokeWidth={2.5} />} text="5 khóa cốt lõi" />
                <InfoChip icon={<ChartColumnBig size={16} strokeWidth={2.5} />} text="Có capstone" />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/study-mode"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-foreground bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-pop transition-all duration-300 transition-bouncy hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-pop-active"
                >
                  Đăng Ký và Vào Chế Độ Học
                </Link>
                <Button variant="secondary">Tải Syllabus</Button>
              </div>
            </Card>

            <Card className="h-fit p-7" variant="default">
              <h2 className="mb-4 text-2xl font-bold">Tóm Tắt Chương Trình</h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <GraduationCap size={16} className="mt-0.5 text-accent" /> Lộ trình từ cơ bản đến nâng cao
                </li>
                <li className="flex items-start gap-2">
                  <Files size={16} className="mt-0.5 text-secondary" /> Worksheet và rubric đánh giá
                </li>
                <li className="flex items-start gap-2">
                  <Users size={16} className="mt-0.5 text-quaternary" /> Mentor office hours hàng tuần
                </li>
              </ul>
            </Card>
          </div>
        </section>

        <section className="container-playful pb-20 md:pb-24">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold md:text-4xl">Chi Tiết Lộ Trình</h2>
            <p className="mt-2 text-muted-foreground">Nội dung được ánh xạ trực tiếp theo 5 trụ cột khóa học của CIO Academy.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module, index) => (
              <Card key={module.title} className="pt-10" variant={index === 1 ? "featured" : "default"} id={module.id}>
                <div
                  className={`absolute -top-6 left-6 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground ${module.color}`}
                >
                  <BookOpen size={22} strokeWidth={2.5} className="text-white" />
                </div>
                <h3 className="mb-4 text-2xl font-bold">{module.title}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {module.lessons.map((lesson) => (
                    <li key={lesson}>• {lesson}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function InfoChip({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-white px-3 py-1.5 text-sm font-medium shadow-pop">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-tertiary/70">{icon}</span>
      {text}
    </span>
  );
}
