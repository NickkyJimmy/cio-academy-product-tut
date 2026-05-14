import { Menu } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-50 border-b-2 border-[var(--foreground)] bg-[var(--background)]/90 px-6 py-4 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
        >
          <div className="h-8 w-8 rotate-12 rounded-md border-2 border-[var(--foreground)] bg-[var(--tertiary)] shadow-[2px_2px_0px_0px_var(--foreground)]" />
          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-[var(--foreground)]">CIO Academy</span>
            <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">Phòng Lab Nghiên Cứu</span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/course/overview"
            className="font-bold text-[var(--foreground)] hover:text-[var(--accent)] hover:underline hover:decoration-2 hover:decoration-wavy hover:underline-offset-4"
          >
            Tổng Quan Khóa Học
          </Link>
          <Link
            href="/study-mode"
            className="font-bold text-[var(--foreground)] hover:text-[var(--accent)] hover:underline hover:decoration-2 hover:decoration-wavy hover:underline-offset-4"
          >
            Chế Độ Học
          </Link>
          <Link
            href="/study-mode"
            className="inline-flex h-10 items-center justify-center rounded-full border-2 border-foreground bg-accent px-4 text-sm font-bold text-accent-foreground shadow-pop transition-all duration-300 transition-bouncy hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-pop-active"
          >
            Đăng Ký Ngay
          </Link>
        </div>

        <button
          className="rounded-md p-1 text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] md:hidden"
          type="button"
          aria-label="Mở menu điều hướng"
        >
          <Menu size={24} strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}
