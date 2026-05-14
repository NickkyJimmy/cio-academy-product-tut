import Link from "next/link";

const productLinks = [
  { label: "Nghiên cứu định tính", href: "/course/overview" },
  { label: "Nghiên cứu định lượng", href: "/course/overview" },
  { label: "Desk Research", href: "/course/overview" },
  { label: "Chương trình học", href: "/#pricing" },
  { label: "Cohort", href: "/#features" },
] as const;

const companyLinks = [
  { label: "Về CIO Academy", href: "/about" },
  { label: "Đội ngũ giảng viên", href: "/faculty" },
  { label: "Blog nghiên cứu", href: "/blog" },
  { label: "Liên hệ", href: "/contact" },
] as const;

const resourceLinks = [
  { label: "Thư viện phương pháp", href: "/resources" },
  { label: "Trung tâm hỗ trợ", href: "/help" },
  { label: "Hướng dẫn trích dẫn", href: "/guide" },
  { label: "Cộng đồng", href: "/community" },
] as const;

const legalLinks = [
  { label: "Chính sách bảo mật", href: "/privacy" },
  { label: "Điều khoản sử dụng", href: "/terms" },
  { label: "Chính sách cookie", href: "/cookies" },
  { label: "GDPR", href: "/gdpr" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mt-12 overflow-hidden bg-[var(--foreground)] px-6 py-20 text-[var(--background)]">
      <svg
        aria-label="Footer decorative wave"
        className="absolute top-0 left-0 h-12 w-full text-[#1f2e4d]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
      >
        <title>Footer decorative wave</title>
        <path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          fill="currentColor"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-5">
        <div className="col-span-1">
          <div className="mb-6 flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-[var(--tertiary)]" />
            <span className="text-2xl font-bold">CIO Academy</span>
          </div>
          <p className="text-[var(--muted-foreground)]">Nền tảng học tập nghiên cứu dành cho đội ngũ ra quyết định dựa trên bằng chứng.</p>
        </div>

        <FooterColumn title="Khóa học" links={productLinks} />
        <FooterColumn title="Học viện" links={companyLinks} />
        <FooterColumn title="Tài nguyên" links={resourceLinks} />
        <FooterColumn title="Pháp lý" links={legalLinks} />
      </div>

      <div className="mt-20 border-t border-white/10 pt-8 text-center text-sm text-white/40">
        © 2026 CIO Academy. Đã đăng ký mọi quyền.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <div>
      <h4 className="mb-4 font-bold text-[var(--accent)]">{title}</h4>
      <ul className="space-y-2">
        {links.map((item) => (
          <li key={item.label}>
            <Link
              className="text-[var(--background)] hover:text-[var(--tertiary)] hover:underline hover:decoration-wavy"
              href={item.href}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
