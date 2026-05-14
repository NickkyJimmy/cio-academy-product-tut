import { FlaskConical, SearchCheck, Sigma } from "lucide-react";

import { Card } from "@/components/ui/card";

import type { SectionProps } from "./hero-section";

const features = [
  {
    title: "Nghiên Cứu Định Tính",
    description: "Thực hành phỏng vấn, thảo luận nhóm và phân tích chủ đề để hiểu sâu bối cảnh người dùng.",
    color: "bg-accent",
    icon: SearchCheck,
  },
  {
    title: "Nghiên Cứu Định Lượng",
    description: "Thiết kế khảo sát, chạy kiểm định thống kê và diễn giải dữ liệu một cách tự tin.",
    color: "bg-secondary",
    icon: Sigma,
  },
  {
    title: "Desk Research",
    description: "Tổng hợp tài liệu thứ cấp, báo cáo thị trường và văn bản chính sách thành insight hành động.",
    color: "bg-tertiary",
    icon: FlaskConical,
  },
] as const;

export function FeaturesSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className="container-playful relative py-24">
        <div className="mb-14 max-w-2xl space-y-4">
          <h2 className="text-3xl font-extrabold md:text-5xl">Bộ Ba Năng Lực Nghiên Cứu</h2>
          <p className="text-muted-foreground md:text-lg">
            Lộ trình học thực chiến giúp bạn xây năng lực nghiên cứu từ nền tảng đến ứng dụng.
          </p>
        </div>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-52 left-0 hidden w-full md:block"
          viewBox="0 0 1200 200"
        >
          <path
            d="M50,90 C220,10 380,180 560,95 C720,25 930,170 1140,85"
            stroke="#64748B"
            strokeWidth="3"
            strokeDasharray="12 10"
            fill="none"
            opacity="0.45"
          />
        </svg>

        <div className="relative grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="pt-10" variant={index === 1 ? "featured" : "default"}>
                <div
                  className={`absolute -top-6 left-6 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground ${feature.color}`}
                >
                  <Icon size={22} strokeWidth={2.5} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">{feature.title}</h3>
                <p className="leading-7 text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
        <div className="squiggle-divider mt-12 hidden h-8 w-full md:block" aria-hidden="true" />
      </div>
    </section>
  );
}
