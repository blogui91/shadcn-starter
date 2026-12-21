"use client"

import { useRouter } from "next/navigation"

import { RecoverRequestForm } from "@/components/auth/recover-request-form"

export default function RecoverPage() {
  const router = useRouter()
  return (
    <RecoverRequestForm onSubmit={() => router.push("/recuperar/verificar")} />
  )
}
