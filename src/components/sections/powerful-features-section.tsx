import {
  ChartNoAxesColumnIncreasing,
  Globe,
  Headphones,
  Link as LinkIcon,
  Shield,
  Users,
  Zap,
} from "lucide-react";

import type { SectionProps } from "./hero-section";

const features = [
  {
    title: "Cộng tác thời gian thực",
    description: "Làm việc liền mạch cùng nhóm nghiên cứu, đồng bộ cập nhật và giữ nhịp tiến độ.",
    icon: Users,
    iconBg: "bg-[var(--accent)]",
    cornerBg: "bg-[var(--secondary)]",
  },
  {
    title: "Tự động hóa thông minh",
    description: "Tự động hóa tác vụ lặp lại để tập trung vào phân tích và ra quyết định.",
    icon: Zap,
    iconBg: "bg-[var(--secondary)]",
    cornerBg: "bg-[var(--tertiary)]",
  },
  {
    title: "Phân tích nâng cao",
    description: "Khai thác insight từ dữ liệu bằng báo cáo trực quan và chỉ số có thể hành động.",
    icon: ChartNoAxesColumnIncreasing,
    iconBg: "bg-[var(--tertiary)]",
    cornerBg: "bg-[var(--quaternary)]",
  },
  {
    title: "Tích hợp linh hoạt",
    description: "Kết nối với công cụ quen thuộc để giữ nguyên workflow của đội ngũ.",
    icon: LinkIcon,
    iconBg: "bg-[var(--quaternary)]",
    cornerBg: "bg-[var(--accent)]",
  },
  {
    title: "Bảo mật cấp doanh nghiệp",
    description: "Mã hóa và tiêu chuẩn bảo mật nghiêm ngặt để bảo vệ dữ liệu nghiên cứu.",
    icon: Shield,
    iconBg: "bg-[var(--accent)]",
    cornerBg: "bg-[var(--secondary)]",
  },
  {
    title: "Hỗ trợ 24/7",
    description: "Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ khi bạn cần.",
    icon: Headphones,
    iconBg: "bg-[var(--secondary)]",
    cornerBg: "bg-[var(--tertiary)]",
  },
  {
    title: "Hạ tầng toàn cầu",
    description: "Triển khai nhanh trên nhiều khu vực để đảm bảo độ trễ thấp cho mọi người học.",
    icon: Globe,
    iconBg: "bg-[var(--tertiary)]",
    cornerBg: "bg-[var(--quaternary)]",
  },
] as const;

export function PowerfulFeaturesSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={`${className ?? ""} relative overflow-hidden px-6 py-24`}>
      <svg aria-label="Họa tiết trang trí" className="absolute top-0 left-0 -z-10 h-full w-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <title>Họa tiết chấm tròn</title>
        <pattern id="pattern-circles" width="40" height="40" patternUnits="userSpaceOnUse" x="0" y="0">
          <circle cx="20" cy="20" r="2" fill="currentColor" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#pattern-circles)" />
      </svg>

      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-extrabold text-[var(--foreground)] md:text-5xl">Tính Năng Nổi Bật</h2>
          <p className="mx-auto max-w-2xl text-lg text-[var(--muted-foreground)]">Mọi thứ bạn cần để học và nghiên cứu hiệu quả.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative flex flex-col rounded-2xl border-2 border-[var(--foreground)] bg-white p-8 shadow-[8px_8px_0px_0px_var(--muted)] transition-shadow hover:shadow-[8px_8px_0px_0px_var(--accent)]"
              >
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--foreground)] text-[var(--foreground)] shadow-[2px_2px_0px_0px_var(--foreground)] ${feature.iconBg}`}>
                  <Icon size={24} strokeWidth={2.5} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[var(--foreground)]">{feature.title}</h3>
                <p className="text-[var(--muted-foreground)]">{feature.description}</p>
                <div className={`absolute top-0 right-0 h-8 w-8 rounded-bl-2xl border-b-2 border-l-2 border-[var(--foreground)] ${feature.cornerBg}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
