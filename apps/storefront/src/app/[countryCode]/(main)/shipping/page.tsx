import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import {
  PoliciesUnavailable,
  PolicyPage,
  ShippingSummary,
} from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "اطلاعات ارسال",
  description: "هزینه و زمان ارسال.",
}

export default async function ShippingPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const { current, currencyCode } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title="اطلاعات ارسال">
      {current ? (
        <>
          <p>
            سفارش‌ها به {countryCode.toUpperCase()} با هزینه‌ها و زمان‌های ارسال
            زیر فرستاده می‌شوند.
          </p>
          <ShippingSummary policies={current} currencyCode={currencyCode} />
          <p className="text-ui-fg-subtle">
            روش‌های ارسال موجود و هزینهٔ نهایی هنگام تسویه‌حساب نمایش داده می‌شوند.
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
