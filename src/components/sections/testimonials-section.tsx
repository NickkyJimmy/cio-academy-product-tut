import Image from "next/image";
import type { SectionProps } from "./hero-section";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rotation: "rotate-2" | "-rotate-2";
};

const testimonials: Testimonial[] = [
  {
    quote:
      "CIO Academy giúp nhóm chính sách của chúng tôi xây dựng quy trình tổng hợp định tính chặt chẽ hơn.",
    name: "Sarah Chen",
    role: "Giám đốc Nghiên cứu, TechFlow Institute",
    avatar: "https://i.pravatar.cc/112?img=32",
    rotation: "rotate-2",
  },
  {
    quote: "Module định lượng giúp đội phân tích trẻ nắm chắc kiểm định giả thuyết và thiết kế khảo sát.",
    name: "Marcus Rodriguez",
    role: "Trưởng bộ phận Data Learning, InnovateLab",
    avatar: "https://i.pravatar.cc/112?img=12",
    rotation: "-rotate-2",
  },
  {
    quote: "Desk research giúp chúng tôi rút ngắn thời gian làm báo cáo nhưng tăng chất lượng trích dẫn.",
    name: "Elena Popov",
    role: "VP Insights, CloudScale",
    avatar: "https://i.pravatar.cc/112?img=47",
    rotation: "rotate-2",
  },
  {
    quote: "Đội cohort của tôi dùng trục định tính để cải thiện độ tin cậy khi mã hóa dữ liệu phỏng vấn.",
    name: "David Kim",
    role: "Program Lead, CloudNet University",
    avatar: "https://i.pravatar.cc/112?img=15",
    rotation: "-rotate-2",
  },
  {
    quote: "Khung desk research giúp startup của chúng tôi kiểm chứng giả định trước khi đầu tư lớn.",
    name: "Jessica Wu",
    role: "Founder, StartUp X Research Lab",
    avatar: "https://i.pravatar.cc/112?img=5",
    rotation: "rotate-2",
  },
  {
    quote: "CIO Academy biến mixed-methods thành kỹ năng thực tế, dễ áp dụng ngay cho dự án hiện tại.",
    name: "Alex Thompson",
    role: "Research Manager, Enterprise Corp",
    avatar: "https://i.pravatar.cc/112?img=68",
    rotation: "-rotate-2",
  },
];

export function TestimonialsSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={`${className ?? ""} bg-[var(--tertiary)] px-6 py-24`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-[var(--foreground)] md:text-5xl">Được tin dùng bởi các đội nghiên cứu</h2>
          <p className="mt-4 text-xl font-medium text-[var(--foreground)]/80">
            Lắng nghe trải nghiệm từ tổ chức giáo dục và doanh nghiệp đang học tại CIO Academy.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className={`group relative transition-all duration-300 transition-bouncy motion-safe:hover:rotate-0 motion-safe:hover:scale-[1.02] ${item.rotation}`}
            >
              <div className="relative rounded-2xl border-2 border-[var(--foreground)] bg-white p-8 shadow-[6px_6px_0px_0px_var(--foreground)] transition-all duration-300 transition-bouncy motion-safe:group-hover:shadow-[10px_10px_0px_0px_var(--foreground)]">
                <p className="mb-6 text-lg leading-relaxed font-medium text-[var(--foreground)]">&quot;{item.quote}&quot;</p>
                <div className="absolute -bottom-3 left-8 h-6 w-6 rotate-45 border-r-2 border-b-2 border-[var(--foreground)] bg-white" />
              </div>
              <div className="mt-6 flex items-center gap-4 pl-4">
                <Image
                  alt={item.name}
                  className="h-14 w-14 rounded-full border-2 border-[var(--foreground)] object-cover shadow-[2px_2px_0px_0px_var(--foreground)]"
                  height={56}
                  width={56}
                  src={item.avatar}
                />
                <div>
                  <div className="font-bold text-[var(--foreground)]">{item.name}</div>
                  <div className="text-sm text-[var(--foreground)]/80">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
