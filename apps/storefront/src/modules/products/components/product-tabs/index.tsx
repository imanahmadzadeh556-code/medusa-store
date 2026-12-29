"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "اطلاعات محصول",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "ارسال و مرجوعی",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-2 gap-x-8">
        <div className="flex flex-col gap-y-4">
          <div>
            <span className="font-semibold">جنس</span>
            <p>{product.material ? product.material : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">کشور سازنده</span>
            <p>{product.origin_country ? product.origin_country : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">نوع</span>
            <p>{product.type ? product.type.value : "-"}</p>
          </div>
        </div>
        <div className="flex flex-col gap-y-4">
          <div>
            <span className="font-semibold">وزن</span>
            <p>{product.weight ? `${product.weight} گرم` : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">ابعاد</span>
            <p>
              {product.length && product.width && product.height
                ? `طول ${product.length} × عرض ${product.width} × ارتفاع ${product.height}`
                : "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-1 gap-y-8">
        <div className="flex items-start gap-x-2">
          <FastDelivery />
          <div>
            <span className="font-semibold">ارسال سریع</span>
            <p className="max-w-sm">
              بسته شما طی ۳ تا ۵ روز کاری به محل دریافت یا درِ منزلتان می‌رسد.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Refresh />
          <div>
            <span className="font-semibold">تعویض آسان</span>
            <p className="max-w-sm">
              اندازه مناسب نیست؟ نگران نباشید؛ کالای شما را با کالای دیگری
              تعویض می‌کنیم.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Back />
          <div>
            <span className="font-semibold">مرجوعی آسان</span>
            <p className="max-w-sm">
              کافی است کالا را مرجوع کنید تا پولتان را برگردانیم. بدون پرسش
              اضافه، تلاش می‌کنیم فرایند مرجوعی برایتان ساده باشد.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
