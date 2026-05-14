import { Bookmark, CheckCircle2, Clock3, ListVideo, PlayCircle, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const lessons = [
  { title: "Qualitative Basics", duration: "32 phút", status: "done" },
  { title: "Survey Design", duration: "28 phút", status: "current" },
  { title: "Desk Research", duration: "36 phút", status: "next" },
  { title: "Data Storytelling", duration: "24 phút", status: "next" },
  { title: "Policy Evaluation", duration: "41 phút", status: "next" },
] as const;

export default function StudyModePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container-playful py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="secondary" className="mb-3">Đã đăng ký: Chế Độ Học</Badge>
            <h1 className="text-3xl font-extrabold md:text-5xl">Chế Độ Học: Bài Giảng Trực Tuyến</h1>
            <p className="mt-2 text-muted-foreground">Xem video, theo dõi tiến độ và hoàn thành mục tiêu học trong ngày.</p>
          </div>
          <Button icon>Đánh Dấu Hoàn Thành</Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Card className="p-5 md:p-6" variant="featured">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">Bài hiện tại: Survey Design Fundamentals</h2>
              <Badge variant="accent">Video YouTube</Badge>
            </div>

            <div className="overflow-hidden rounded-xl border-2 border-foreground bg-black shadow-[6px_6px_0px_0px_var(--foreground)]">
              <div className="relative w-full pt-[56.25%]">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/fEFLNGJ9kCY"
                  title="Video bài học CIO Academy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary">Ghi Chú</Button>
              <Button variant="secondary">Mở Transcript</Button>
              <Button variant="secondary">Đánh Dấu Bài Học</Button>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6" variant="default">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><ListVideo size={18} /> Danh Sách Bài Học</h3>
              <ul className="space-y-3">
                {lessons.map((lesson) => (
                  <li key={lesson.title} className="flex items-center justify-between rounded-xl border-2 border-foreground/20 bg-white px-4 py-3">
                    <div className="flex items-center gap-3">
                      {lesson.status === "done" ? (
                        <CheckCircle2 className="text-quaternary" size={20} strokeWidth={2.5} />
                      ) : lesson.status === "current" ? (
                        <PlayCircle className="text-accent" size={20} strokeWidth={2.5} />
                      ) : (
                        <Bookmark className="text-secondary" size={20} strokeWidth={2.5} />
                      )}
                      <div>
                        <p className="font-bold">{lesson.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {lesson.status === "done" ? "Đã hoàn thành" : lesson.status === "current" ? "Đang học" : "Tiếp theo"}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-muted-foreground">{lesson.duration}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6" variant="default">
              <h3 className="mb-3 text-xl font-bold">Tiến Độ</h3>
              <div className="mb-3 h-4 overflow-hidden rounded-full border-2 border-foreground bg-muted">
                <div className="h-full w-[38%] bg-accent" />
              </div>
              <p className="text-sm text-muted-foreground">Hoàn thành 38% · 2/5 bài đang đi đúng kế hoạch tuần</p>
            </Card>

            <Card className="p-6" variant="default">
              <h3 className="mb-3 text-xl font-bold">Mục Tiêu Hôm Nay</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Clock3 size={16} className="text-secondary" /> 45 phút học tập trung</li>
                <li className="flex items-center gap-2"><Target size={16} className="text-tertiary" /> Hoàn thành checkpoint Survey Design</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-quaternary" /> Gửi 1 insight phản tư</li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
