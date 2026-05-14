import type { SectionProps } from "./hero-section";

const marqueeWords = [
  "Nghiên Cứu Định Tính",
  "Nghiên Cứu Định Lượng",
  "Desk Research",
  "Thiết Kế Nghiên Cứu",
  "Năng Lực Dữ Liệu",
  "Tổng Hợp Bằng Chứng",
] as const;

export function MarqueeSection({ id, className }: SectionProps) {
  const content = [...marqueeWords, ...marqueeWords];

  return (
    <section id={id} className={className} aria-label="Điểm nhấn trục nghiên cứu">
      <div className="border-y-2 border-foreground bg-quaternary/35 py-4">
        <div className="overflow-hidden">
          <ul className="marquee-track flex w-max items-center gap-8 motion-reduce:animate-none">
            {content.map((word, index) => (
              <li key={`${word}-${index}`} className="flex items-center gap-8 text-sm font-extrabold tracking-wide uppercase">
                <span>{word}</span>
                <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
