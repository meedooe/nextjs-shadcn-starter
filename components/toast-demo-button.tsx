"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export function ToastDemoButton() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("스타터킷이 정상적으로 동작하고 있어요!")
      }
    >
      토스트 알림 테스트
    </Button>
  )
}
