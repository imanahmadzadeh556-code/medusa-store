import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { PoliciesUnavailable, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "قوانین مرجوعی",
  description: "نحوه مرجوع کردن کالا و بازگشت پول.",
}

export default async function ReturnsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const { current } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title="قوانین مرجوعی">
      {current ? (
        <>
          <p>
            تا {current.returnWindowDays} روز پس از تحویل می‌توانید کالا را
            مرجوع کنید. کالاهای مرجوعی با پست فرستاده می‌شوند.
          </p>
          <p>
            {current.freeReturns
              ? "هزینه ارسال کالای مرجوعی رایگان است."
              : "هزینه ارسال کالای مرجوعی بر عهده مشتری است."}
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
