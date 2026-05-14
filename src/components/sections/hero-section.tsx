"use client";

import { Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface SectionProps {
  id?: string;
  className?: string;
}

const wheelCourses = [
  "Nền Tảng Định Tính",
  "Thiết Kế Khảo Sát",
  "Desk Research",
  "Kể Chuyện Dữ Liệu",
  "Đánh Giá Chính Sách",
];

export function HeroSection({ id, className }: SectionProps) {
  const [rotation, setRotation] = useState(0);
  const [selected, setSelected] = useState("Nhấn quay để chọn khóa học");
  const [isSpinning, setIsSpinning] = useState(false);

  const segment = 360 / wheelCourses.length;
  const labelRadius = 34;

  const wheelBackground = useMemo(() => {
    const colors = ["var(--accent)", "var(--secondary)", "var(--tertiary)", "var(--quaternary)", "#60a5fa"];
    return `conic-gradient(${colors
      .map((color, i) => `${color} ${i * segment}deg ${(i + 1) * segment}deg`)
      .join(",")})`;
  }, [segment]);

  const spinWheel = () => {
    if (isSpinning) return;

    const index = Math.floor(Math.random() * wheelCourses.length);
    const targetAngle = index * segment + segment / 2;
    const pointerAngle = 270;
    const delta = (pointerAngle - targetAngle + 360) % 360;
    const nextRotation = rotation + 5 * 360 + delta;

    setIsSpinning(true);
    setRotation(nextRotation);

    window.setTimeout(() => {
      setSelected(wheelCourses[index]);
      setIsSpinning(false);
    }, 3400);
  };

  return (
    <section id={id} className={className}>
      <div className="container-playful relative grid gap-10 py-24 md:grid-cols-2 md:items-center">
        <div className="pointer-events-none absolute -top-10 -left-6 hidden h-40 w-40 rounded-full bg-tertiary md:block" />
        <div className="pointer-events-none absolute -right-8 bottom-8 hidden h-24 w-24 rotate-12 rounded-[1rem] border-2 border-foreground bg-secondary md:block" />
        <div className="pointer-events-none absolute top-20 left-[46%] hidden h-6 w-6 rotate-12 rounded-sm border-2 border-foreground bg-accent md:block" />

        <div className="relative z-10 space-y-6 animate-pop-in">
          <p className="inline-flex rounded-full border-2 border-foreground bg-quaternary px-4 py-1 text-xs font-bold tracking-[0.12em] uppercase">
            Nền Tảng Nghiên Cứu CIO Academy
          </p>
          <h1 className="text-4xl leading-tight font-extrabold text-foreground md:text-6xl">Quay mỗi ngày, mở rộng tri thức.</h1>
          <p className="max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
            Dùng vòng quay ngẫu nhiên để chọn khóa học tiếp theo ngay lập tức.
          </p>
          <form className="flex flex-col gap-3 sm:flex-row sm:items-end" aria-label="Đăng ký nhận cập nhật">
            <Input
              id="email"
              label="Nhận cập nhật khóa học"
              type="email"
              placeholder="ban@tochuc.com"
              className="sm:w-72"
            />
            <Button type="submit" icon>
              Tham Gia CIO Academy
            </Button>
          </form>
        </div>

        <div className="relative z-10 animate-pop-in [animation-delay:120ms]">
          <div className="absolute inset-0 -z-10 -translate-x-4 translate-y-4 rounded-[2rem] bg-dot-grid" />
          <div className="radius-blob-speech relative overflow-hidden border-2 border-foreground bg-diagonal-stripes p-6 shadow-pop md:p-8">
            <div className="flex h-[380px] w-full flex-col items-center justify-center gap-4 md:h-[460px]">
              <button
                type="button"
                onClick={spinWheel}
                className="relative mx-auto h-[21rem] w-[21rem] rounded-full border-4 border-foreground bg-white shadow-[8px_8px_0px_0px_var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:h-[26rem] md:w-[26rem]"
                aria-label="Quay vòng chọn khóa học ngẫu nhiên"
                disabled={isSpinning}
              >
                <div
                  className="absolute inset-3 overflow-hidden rounded-full border-2 border-foreground transition-transform duration-[3400ms] ease-[cubic-bezier(0.17,0.67,0.22,1)]"
                  style={{ transform: `rotate(${rotation}deg)`, background: wheelBackground }}
                >
                  {wheelCourses.map((course, index) => {
                    const angle = index * segment;
                    const radians = ((angle - 90) * Math.PI) / 180;
                    const x = 50 + labelRadius * Math.cos(radians);
                    const y = 50 + labelRadius * Math.sin(radians);
                    return (
                      <span
                        key={course}
                        className="absolute w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/50 bg-white/90 px-2 py-1 text-center text-[9px] font-bold text-foreground md:w-28 md:text-[10px]"
                        style={{ left: `${x}%`, top: `${y}%` }}
                      >
                        {course}
                      </span>
                    );
                  })}
                </div>

                <div className="absolute inset-[35%] flex items-center justify-center rounded-full border-2 border-foreground bg-white">
                  <Sparkles size={28} strokeWidth={2.5} className="text-accent" />
                </div>
                <div className="absolute -top-4 left-1/2 h-0 w-0 -translate-x-1/2 border-r-[12px] border-b-[20px] border-l-[12px] border-r-transparent border-b-foreground border-l-transparent" />
              </button>

              <p className="rounded-full border-2 border-foreground bg-white px-4 py-2 text-sm font-bold">
                Khóa học tiếp theo: {selected}
              </p>

              <Button type="button" onClick={spinWheel} disabled={isSpinning}>
                {isSpinning ? "Đang quay..." : "Quay Ngay"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
