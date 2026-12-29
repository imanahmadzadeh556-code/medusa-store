import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "تماس با ما",
  description: `راه‌های تماس با ${STORE_NAME}.`,
}

export default function ContactPage() {
  return (
    <PolicyPage title="تماس با ما">
      <PlaceholderNotice />
      <p>
        دربارهٔ سفارش، ارسال یا مرجوعی پرسشی دارید؟ با خدمات مشتریان{" "}
        {STORE_NAME} تماس بگیرید و شمارهٔ سفارش را اعلام کنید.
      </p>
    </PolicyPage>
  )
}
