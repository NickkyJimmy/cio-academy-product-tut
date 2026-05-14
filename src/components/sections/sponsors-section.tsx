import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { SectionProps } from "./hero-section";

const courses = [
  {
    href: "/course/overview#qualitative-basics",
    title: "Qualitative Basics",
    description: "Nắm vững cách thiết kế phỏng vấn, điều phối thảo luận nhóm và mã hóa dữ liệu định tính.",
    image: "/mock-courses/qualitative-basics.svg",
    imageAlt: "Qualitative Basics",
    cardClass: "rounded-3xl rounded-tl-none",
    shadow: "shadow-[8px_8px_0px_0px_var(--accent)]",
    corner: "rounded-bl-full bg-[var(--accent)]",
    bubble: "bg-[var(--tertiary)]",
  },
  {
    href: "/course/overview#survey-design",
    title: "Survey Design",
    description: "Thiết kế bảng hỏi chuẩn, chọn mẫu phù hợp và kiểm soát sai lệch trong khảo sát.",
    image: "/mock-courses/survey-design.svg",
    imageAlt: "Survey Design",
    cardClass: "rounded-3xl rounded-tr-none",
    shadow: "shadow-[8px_8px_0px_0px_var(--tertiary)]",
    corner: "rounded-bl-3xl bg-[var(--secondary)]",
    bubble: "bg-[var(--quaternary)]",
  },
  {
    href: "/course/overview#desk-research",
    title: "Desk Research",
    description: "Đánh giá độ tin cậy nguồn, tổng hợp tài liệu và lập bản đồ bằng chứng hiệu quả.",
    image: "/mock-courses/desk-research.svg",
    imageAlt: "Desk Research",
    cardClass: "rounded-3xl rounded-tl-none",
    shadow: "shadow-[8px_8px_0px_0px_var(--secondary)]",
    corner: "rounded-bl-full bg-[var(--quaternary)]",
    bubble: "bg-[var(--accent)]",
  },
  {
    href: "/course/overview#data-storytelling",
    title: "Data Storytelling",
    description: "Biến dữ liệu thành câu chuyện thuyết phục với trực quan hóa rõ ràng và thông điệp mạch lạc.",
    image: "/mock-courses/data-storytelling.svg",
    imageAlt: "Data Storytelling",
    cardClass: "rounded-3xl rounded-tr-none",
    shadow: "shadow-[8px_8px_0px_0px_var(--quaternary)]",
    corner: "rounded-bl-3xl bg-[var(--tertiary)]",
    bubble: "bg-[var(--secondary)]",
  },
  {
    href: "/course/overview#policy-evaluation",
    title: "Policy Evaluation",
    description: "Đo lường tác động chính sách bằng phương pháp hỗn hợp và khung đánh giá thực tiễn.",
    image: "/mock-courses/policy-evaluation.svg",
    imageAlt: "Policy Evaluation",
    cardClass: "rounded-3xl rounded-tl-none",
    shadow: "shadow-[8px_8px_0px_0px_var(--accent)]",
    corner: "rounded-bl-full bg-[var(--secondary)]",
    bubble: "bg-[var(--tertiary)]",
  },
] as const;

export function SponsorsSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={`${className ?? ""} relative overflow-hidden px-6 py-32 md:py-40`}>
      <div className="absolute top-10 right-[10%] -z-10 h-32 w-32 rounded-full border-4 border-[var(--tertiary)] opacity-10" />
      <div className="absolute bottom-20 left-[5%] -z-10 h-40 w-40 rotate-12 border-4 border-[var(--secondary)] opacity-10" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-24 text-center">
          <div className="mb-6 inline-block rotate-2 rounded-lg border-2 border-[var(--foreground)] bg-[var(--secondary)] px-6 py-3 text-sm font-bold text-white uppercase tracking-wide shadow-[4px_4px_0px_0px_var(--foreground)] md:text-base">
            Thư Viện Khóa Học
          </div>
          <h2 className="mb-6 text-5xl font-extrabold text-[var(--foreground)] md:text-6xl lg:text-7xl">Khám Phá 5 Khóa Nghiên Cứu</h2>
          <p className="mx-auto max-w-2xl text-xl text-[var(--muted-foreground)] md:text-2xl">
            Chọn một khóa học để bắt đầu hành trình nghiên cứu tại CIO Academy.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.title}
              href={course.href}
              className={`group relative flex flex-col overflow-hidden border-2 border-[var(--foreground)] bg-white p-6 transition-all ${course.cardClass} ${course.shadow}`}
            >
              <div className={`absolute top-0 right-0 h-12 w-12 opacity-20 ${course.corner}`} />

              <div className="relative mb-8 aspect-square overflow-hidden rounded-2xl border-2 border-[var(--foreground)] bg-gradient-to-br from-[var(--muted)] to-white">
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover p-3 transition-transform duration-500 group-hover:scale-110 md:p-4"
                />
              </div>

              <div className="flex flex-1 flex-col">
                <h3 className="mb-4 text-2xl font-bold text-[var(--foreground)] md:text-3xl">{course.title}</h3>
                <p className="mb-6 flex-1 text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">{course.description}</p>

                <div className="mt-auto flex items-center gap-2 text-sm font-bold text-[var(--accent)] uppercase tracking-wide transition-all group-hover:gap-4">
                  <span>Xem Khóa Học</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent)] text-white transition-all group-hover:bg-white group-hover:text-[var(--accent)]">
                    <ArrowRight size={12} strokeWidth={3} />
                  </span>
                </div>
              </div>

              <div className={`absolute -right-8 -bottom-8 h-24 w-24 rounded-full opacity-0 transition-opacity group-hover:opacity-20 ${course.bubble}`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
