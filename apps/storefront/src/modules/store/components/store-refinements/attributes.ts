import { PRODUCT_INDEX_NAME, priceAttribute } from "@lib/search-client"

export const OPTION_VALUES_ATTRIBUTE = "option_values"
export const CATEGORY_ATTRIBUTE = "category"
// The index calls the product's tags "labels".
export const LABELS_ATTRIBUTE = "labels"

const OPTION_TITLE_LABELS: Record<string, string> = {
  color: "رنگ",
  colour: "رنگ",
  size: "اندازه",
}

export function formatOptionTitle(title: string) {
  return OPTION_TITLE_LABELS[title.trim().toLowerCase()] ?? title
}

export const getSortOptions = (currencyCode: string) => {
  const minPrice = priceAttribute("min_price", currencyCode)

  return [
    { value: PRODUCT_INDEX_NAME, label: "مرتبط‌ترین" },
    {
      value: `${PRODUCT_INDEX_NAME}/sort/created_at:desc`,
      label: "جدیدترین‌ها",
    },
    {
      value: `${PRODUCT_INDEX_NAME}/sort/${minPrice}:asc`,
      label: "قیمت: کم به زیاد",
    },
    {
      value: `${PRODUCT_INDEX_NAME}/sort/${minPrice}:desc`,
      label: "قیمت: زیاد به کم",
    }
  ]
}
