"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import type { SectionProps } from "./hero-section";

type FaqItem = {
  question: string;
  answer: string;
};

const items: FaqItem[] = [
  {
    question: "CIO Academy phù hợp với ai?",
    answer:
      "Phù hợp cho sinh viên, chuyên viên phân tích chính sách, UX researcher và đội ngũ giáo dục cần năng lực nghiên cứu thực hành.",
  },
  {
    question: "Ba trục học có thể học riêng lẻ không?",
    answer:
      "Có. Bạn có thể bắt đầu từ định tính, định lượng hoặc desk research, sau đó kết hợp thành quy trình mixed-methods.",
  },
  {
    question: "Khóa học có bài tập dự án không?",
    answer:
      "Có. Mỗi trục đều có bài tập ứng dụng, checkpoint phản biện đồng đẳng và sản phẩm tổng hợp cuối kỳ.",
  },
  {
    question: "Đội nhóm có thể đăng ký chung không?",
    answer:
      "Có. Gói Tổ Chức hỗ trợ đăng ký theo nhóm, phân quyền vai trò và theo dõi tiến độ cohort.",
  },
  {
    question: "Có chứng chỉ hoàn thành không?",
    answer:
      "Có. Học viên nhận chứng chỉ từng trục và chứng chỉ hoàn thành CIO Academy sau khi đạt yêu cầu capstone.",
  },
];

export function FaqSection({ id, className }: SectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id={id} className={`${className ?? ""} px-6 py-24`}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-center text-4xl font-extrabold">Câu hỏi thường gặp</h2>

        <div className="space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border-2 border-[var(--foreground)] bg-white shadow-[4px_4px_0px_0px_var(--muted)]"
              >
                <button
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-[var(--muted)]"
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-bold text-[var(--foreground)]">{item.question}</span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--foreground)] transition-transform ${
                      isOpen
                        ? "rotate-180 bg-[var(--secondary)] text-white"
                        : "bg-white text-[var(--foreground)]"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
                  </span>
                </button>

                <div className={`overflow-hidden bg-[var(--muted)]/30 ${isOpen ? "h-auto" : "h-0"}`}>
                  <p className="px-6 pt-2 pb-6 text-[var(--muted-foreground)]">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
