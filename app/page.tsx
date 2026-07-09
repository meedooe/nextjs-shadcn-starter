import {
  Blocks,
  Code2,
  Moon,
  Palette,
  Sparkles,
  Wand2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ToastDemoButton } from "@/components/toast-demo-button";

const FEATURES = [
  {
    icon: Code2,
    title: "TypeScript",
    description: "엄격한 타입 검사로 안정적인 코드를 작성합니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "CSS 기반 설정으로 빠르게 스타일링합니다.",
  },
  {
    icon: Blocks,
    title: "shadcn/ui",
    description: "접근성을 갖춘 컴포넌트를 그대로 복사해 사용합니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "next-themes로 라이트/다크/시스템 테마를 전환합니다.",
  },
  {
    icon: Sparkles,
    title: "lucide-react",
    description: "일관된 스타일의 아이콘 세트를 제공합니다.",
  },
  {
    icon: Wand2,
    title: "usehooks-ts",
    description: "검증된 React 훅으로 반응형 로직을 직접 구현하지 않습니다.",
  },
] as const;

export default function Home() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 py-16">
      <section className="flex flex-col items-center gap-6 py-16 text-center">
        <Badge variant="secondary">Next.js 15 · App Router</Badge>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          빠르게 시작하는 모던 웹 스타터킷
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          TypeScript, Tailwind CSS, shadcn/ui, lucide-react가 미리 설정되어
          있어 화면 개발에 바로 집중할 수 있습니다.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" nativeButton={false} render={<a href="#get-started" />}>
            시작하기
          </Button>
          <ToastDemoButton />
        </div>
      </section>

      <Separator />

      <section id="features" className="flex flex-col gap-10 scroll-mt-20">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">기능</h2>
          <p className="text-muted-foreground">
            이 스타터킷에 기본으로 포함된 구성입니다.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="size-6 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section
        id="get-started"
        className="flex scroll-mt-20 flex-col items-center gap-6 pb-16 text-center"
      >
        <h2 className="text-2xl font-semibold tracking-tight">시작하기</h2>
        <p className="max-w-md text-muted-foreground">
          새 shadcn/ui 컴포넌트가 필요하면 아래 명령으로 추가하세요.
        </p>
        <Card className="w-full max-w-md">
          <CardContent>
            <code className="block overflow-x-auto text-left text-sm text-muted-foreground">
              npx shadcn add [component]
            </code>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
