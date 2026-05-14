import Image from "next/image";

import type { SectionProps } from "./hero-section";

export function PlatformStorySection({ id, className }: SectionProps) {
  return (
    <section id={id} className={`${className ?? ""} bg-[var(--muted)] px-6 py-24`}>
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 h-full w-full rotate-2 rounded-2xl border-2 border-[var(--foreground)] bg-[var(--tertiary)]" />
          <div className="absolute -right-4 -bottom-4 h-full w-full -rotate-2 rounded-2xl border-2 border-[var(--foreground)] bg-[var(--secondary)]" />
          <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-[var(--foreground)] bg-white shadow-[8px_8px_0px_0px_var(--foreground)]">
            <Image
              alt="Lớp học nghiên cứu CIO Academy"
              className="h-full w-full object-cover"
              height={800}
              width={600}
              src="/giao-su.png"
            />
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-3xl font-extrabold text-[var(--foreground)] md:text-4xl">
            Xây năng lực nghiên cứu từ nền tảng đến tổng hợp bằng chứng nâng cao.
          </h2>
          <p className="mb-8 text-lg text-[var(--muted-foreground)]">
            CIO Academy kết hợp bài giảng, thực hành có hướng dẫn và phản biện đồng đẳng để người học chuyển hóa lý thuyết thành quyết định thực tế.
          </p>
          <div className="rounded-xl border-2 border-[var(--foreground)] bg-[var(--background)] p-6 shadow-[4px_4px_0px_0px_var(--accent)]">
            <p className="font-medium italic text-[var(--foreground)]">
              &quot;Từ thiết kế phỏng vấn đến kiểm định thống kê và desk review, mỗi bài học đều tối ưu để ứng dụng ngay vào công việc.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
