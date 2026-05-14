import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import type { SectionProps } from "./hero-section";

const tiers = [
  {
    name: "Nền Tảng",
    price: "$29",
    subtitle: "Dành cho học viên cá nhân",
    featured: false,
    features: ["Cơ bản nghiên cứu định tính", "Bộ công cụ desk research", "Hỏi đáp cộng đồng"],
  },
  {
    name: "Thực Hành",
    price: "$59",
    subtitle: "Dành cho nhà nghiên cứu",
    featured: true,
    features: ["Đầy đủ 3 trục nghiên cứu", "Bài tập theo cohort", "Nhận phản hồi từ mentor"],
  },
  {
    name: "Tổ Chức",
    price: "$129",
    subtitle: "Dành cho đội nhóm/trường",
    featured: false,
    features: ["Quản lý người học theo nhóm", "Phân tích tiến độ học", "Hỗ trợ ưu tiên"],
  },
] as const;

export function PricingSection({ id, className }: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className="container-playful relative py-24">
        <div className="pointer-events-none absolute top-10 right-0 hidden h-16 w-16 rounded-full border-2 border-foreground bg-secondary/70 md:block" />
        <div className="pointer-events-none absolute -left-4 bottom-20 hidden h-0 w-0 border-t-[18px] border-r-[14px] border-b-[18px] border-l-[14px] border-t-transparent border-r-transparent border-b-transparent border-l-tertiary md:block" />
        <div className="mb-14 max-w-2xl space-y-4">
          <h2 className="text-3xl font-extrabold md:text-5xl">Gói Học Phù Hợp Mỗi Giai Đoạn</h2>
          <p className="text-muted-foreground md:text-lg">Chọn gói CIO Academy phù hợp mục tiêu học tập của bạn.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:items-end">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              variant={tier.featured ? "featured" : "default"}
              className={tier.featured ? "relative md:scale-110" : "relative"}
            >
              {tier.featured ? (
                <Badge
                  variant="tertiary"
                  className="absolute -top-6 right-2 rotate-[15deg] px-4 py-1.5 text-[11px] shadow-pop md:right-4"
                >
                  Phổ Biến Nhất
                </Badge>
              ) : null}

              <p className="text-sm font-bold tracking-[0.12em] text-muted-foreground uppercase">{tier.name}</p>
              <p className="mt-3 text-5xl font-extrabold">{tier.price}</p>
              <p className="mt-2 text-muted-foreground">{tier.subtitle}</p>

              <ul className="my-8 space-y-3">
                {tier.features.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground bg-quaternary">
                      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant={tier.featured ? "primary" : "secondary"} className="w-full" icon={tier.featured}>
                Chọn Gói {tier.name}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
