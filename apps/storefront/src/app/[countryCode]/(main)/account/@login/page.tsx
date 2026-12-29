import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "ورود",
  description: "به حساب کاربری فروشگاه مدوسا وارد شوید.",
}

export default function Login() {
  return <LoginTemplate />
}
