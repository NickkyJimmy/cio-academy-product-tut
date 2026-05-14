import type { SectionProps } from "./hero-section";

export function CtaSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={`${className ?? ""} px-6 py-24`}>
      <div className="mx-auto max-w-5xl rounded-[3rem] rounded-br-none border-4 border-[var(--foreground)] bg-[var(--accent)] p-12 text-center shadow-[16px_16px_0px_0px_var(--foreground)] md:p-20">
        <h2 className="mb-6 text-4xl font-extrabold text-white md:text-6xl">Sẵn sàng nâng cấp năng lực nghiên cứu?</h2>
        <p className="mx-auto mb-8 max-w-xl text-xl font-medium text-white/90">
          Tham gia CIO Academy để thành thạo nghiên cứu định tính, định lượng và desk research cùng đội ngũ cố vấn.
        </p>

        <div className="mx-auto flex max-w-md flex-col gap-4 md:flex-row">
          <input
            className="h-14 w-full rounded-lg border-2 border-white bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 focus-visible:border-white focus-visible:shadow-[4px_4px_0px_0px_#ffffff] focus-visible:outline-none"
            placeholder="Nhập email của bạn"
            type="email"
            aria-label="Email"
          />
          <button
            className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white bg-[var(--tertiary)] px-8 text-base font-bold text-[var(--foreground)] shadow-[4px_4px_0px_0px_#ffffff] transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
            type="button"
          >
            Bắt Đầu Học
          </button>
        </div>
      </div>
    </section>
  );
}
