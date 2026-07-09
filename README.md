# Next Starter

빠르게 웹 개발을 시작할 수 있도록 구성한 모던 웹 스타터킷입니다.

## 기술 스택

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (CSS 기반 설정, `app/globals.css`)
- **shadcn/ui** (`@base-ui/react` 기반 `base-nova` 스타일 — Radix UI가 아닙니다)
- **lucide-react** (아이콘)
- **next-themes** (다크모드)
- **sonner** (토스트 알림)
- **usehooks-ts** (검증된 React 훅 — `useMediaQuery`, `useLocalStorage` 등을 직접 구현하지 않고 사용)

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 폴더 구조

```
app/
  layout.tsx        루트 레이아웃 (ThemeProvider, 헤더/푸터, Toaster 배치)
  page.tsx           홈페이지
  globals.css        Tailwind v4 테마 토큰 (라이트/다크 OKLCH 색상 포함)
components/
  ui/                 shadcn/ui로 설치한 컴포넌트
  layout/             site-header, site-footer, mobile-nav
  theme-provider.tsx  next-themes 래퍼
  theme-toggle.tsx    다크모드 토글 버튼
lib/
  utils.ts            cn() 클래스 병합 헬퍼
```

## 컴포넌트 계층

새 화면을 만들 때는 아래 계층 순서로 조합하는 것을 권장합니다.

| 계층 | 설명 | 예시 |
|---|---|---|
| Tier 0 — Provider | 앱 전역 기능 (라이브러리 래핑) | `ThemeProvider`, `Toaster` |
| Tier 1 — Primitives | shadcn/ui 원자 컴포넌트 | Button, Input, Label, Badge, Avatar, Separator, Skeleton |
| Tier 2 — Composite | 원자 컴포넌트를 조합한 상호작용 단위 | Card, Dialog, Sheet, Dropdown Menu, Tabs, Tooltip |
| Tier 3 — Layout | 사이트 골격을 구성하는 커스텀 컴포넌트 | `SiteHeader`, `SiteFooter`, `MobileNav`, `ThemeToggle` |
| Tier 4 — Page | 실제 라우트 | `app/layout.tsx`, `app/page.tsx` |

## 새 shadcn/ui 컴포넌트 추가하기

```bash
npx shadcn add [component]
```

컴포넌트는 `@base-ui/react` 기반이라 트리거를 다른 요소로 바꿀 때 Radix의 `asChild` 대신 `render` prop을 사용합니다.

```tsx
<Button render={<a href="/docs" />}>문서 보기</Button>
```

## 유틸리티 훅

`useMediaQuery`, `useLocalStorage` 등 흔히 쓰이는 훅은 직접 구현하지 않고 [`usehooks-ts`](https://usehooks-ts.com)를 사용합니다.

```tsx
import { useMediaQuery } from "usehooks-ts"

const isDesktop = useMediaQuery("(min-width: 768px)")
```

## 다크모드

`next-themes`가 `class` 전략으로 다크모드를 관리합니다. 헤더의 테마 토글 버튼(`components/theme-toggle.tsx`)에서 라이트/다크/시스템을 전환할 수 있습니다.
