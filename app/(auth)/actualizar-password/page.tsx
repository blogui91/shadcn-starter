"use client"

import { useRouter } from "next/navigation"

import { UpdatePasswordForm } from "@/components/auth/update-password-form"

export default function UpdatePasswordPage() {
  const router = useRouter()
  return <UpdatePasswordForm onSubmit={() => router.push("/")} />
}
