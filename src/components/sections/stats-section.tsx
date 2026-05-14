import type { SectionProps } from "./hero-section";

export function StatsSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={className + " bg-[var(--foreground)] py-20 text-[var(--background)]"}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        <div className="flex flex-col items-center justify-center rounded-full bg-[var(--accent)] p-6 text-white">
          <span className="text-4xl font-extrabold md:text-5xl">120k+</span>
          <span className="mt-2 text-center text-sm font-bold tracking-wider uppercase">Học viên đang học</span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-none bg-[var(--tertiary)] p-6 text-[var(--foreground)]">
          <span className="text-4xl font-extrabold md:text-5xl">340+</span>
          <span className="mt-2 text-center text-sm font-bold tracking-wider uppercase">Cohort nghiên cứu</span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl bg-[var(--secondary)] p-6 text-white">
          <span className="text-4xl font-extrabold md:text-5xl">24/7</span>
          <span className="mt-2 text-center text-sm font-bold tracking-wider uppercase">Hỗ trợ mentor</span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-tl-3xl rounded-br-3xl bg-[var(--quaternary)] p-6 text-[var(--foreground)]">
          <span className="text-4xl font-extrabold md:text-5xl">89%</span>
          <span className="mt-2 text-center text-sm font-bold tracking-wider uppercase">Tỷ lệ hoàn thành</span>
        </div>
      </div>
    </section>
  );
}
