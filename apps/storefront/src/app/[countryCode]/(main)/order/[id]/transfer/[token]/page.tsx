import { Heading, Text } from "@modules/common/components/ui"
import TransferActions from "@modules/order/components/transfer-actions"
import TransferImage from "@modules/order/components/transfer-image"

export default async function TransferPage({
  params,
}: {
  params: Promise<{ id: string; token: string }>
}) {
  const { id, token } = await params

  return (
    <div className="flex flex-col gap-y-4 items-start w-2/5 mx-auto mt-10 mb-20">
      <TransferImage />
      <div className="flex flex-col gap-y-6">
        <Heading level="h1" className="text-xl text-zinc-900">
          درخواست انتقال سفارش {id}
        </Heading>
        <Text className="text-zinc-600">
          درخواستی برای انتقال مالکیت سفارش شما ({id}) دریافت کرده‌اید.
          اگر با این درخواست موافقید، با انتخاب دکمهٔ زیر انتقال را تأیید کنید.
        </Text>
        <div className="w-full h-px bg-zinc-200" />
        <Text className="text-zinc-600">
          در صورت پذیرش، مالک جدید مسئولیت‌ها و دسترسی‌های مربوط به این سفارش را
          بر عهده می‌گیرد.
        </Text>
        <Text className="text-zinc-600">
          اگر این درخواست را نمی‌شناسید یا می‌خواهید مالک سفارش بمانید، نیازی به
          انجام کاری نیست.
        </Text>
        <div className="w-full h-px bg-zinc-200" />
        <TransferActions id={id} token={token} />
      </div>
    </div>
  )
}
