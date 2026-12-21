"use client"

import { useRouter } from "next/navigation"

import { RecoverResetForm } from "@/components/auth/recover-reset-form"

export default function RecoverResetPage() {
  const router = useRouter()
  return <RecoverResetForm onSubmit={() => router.push("/recuperada")} />
}
