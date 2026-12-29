import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: `نحوه جمع‌آوری و استفاده ${STORE_NAME} از اطلاعات شخصی.`,
}

export default function PrivacyPage() {
  return (
    <PolicyPage title="حریم خصوصی">
      <PlaceholderNotice />
      <p>
        {STORE_NAME} اطلاعاتی را که هنگام تسویه‌حساب وارد می‌کنید، مانند نام،
        ایمیل و آدرس ارسال، برای پردازش و تحویل سفارش شما جمع‌آوری می‌کند.
      </p>
      <p>
        اطلاعات پرداخت توسط ارائه‌دهنده خدمات پرداخت پردازش می‌شود و در فروشگاه
        ذخیره نمی‌شود. کوکی‌ها برای نگهداری سبد خرید و نشست ورود شما استفاده
        می‌شوند.
      </p>
    </PolicyPage>
  )
}
