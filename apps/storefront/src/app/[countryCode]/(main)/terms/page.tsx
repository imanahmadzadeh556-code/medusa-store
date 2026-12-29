import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "شرایط استفاده",
  description: `شرایط خرید از ${STORE_NAME}.`,
}

export default function TermsPage() {
  return (
    <PolicyPage title="شرایط استفاده">
      <PlaceholderNotice />
      <p>
        با ثبت سفارش در {STORE_NAME}، این شرایط را می‌پذیرید. قیمت‌ها، موجودی
        کالاها و روش‌های ارسال در صفحه محصول و هنگام تسویه‌حساب نمایش داده
        می‌شوند و ممکن است بدون اطلاع قبلی تغییر کنند.
      </p>
      <p>
        پس از دریافت پرداخت، سفارش از طریق ایمیل تأیید می‌شود. مرجوعی کالا و
        بازگشت پول طبق قوانین مرجوعی انجام می‌شود.
      </p>
    </PolicyPage>
  )
}
