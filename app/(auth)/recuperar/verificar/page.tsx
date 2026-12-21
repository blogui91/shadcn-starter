"use client"

import { useRouter } from "next/navigation"

import { RecoverVerifyForm } from "@/components/auth/recover-verify-form"

export default function RecoverVerifyPage() {
  const router = useRouter()
  return (
    <RecoverVerifyForm
      onChangeEmail={() => router.push("/recuperar")}
      onVerify={() => router.push("/recuperar/nueva")}
      onResend={() => {}}
    />
  )
}
