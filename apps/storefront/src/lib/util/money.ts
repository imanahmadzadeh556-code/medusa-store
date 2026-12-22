import { isEmpty } from "./isEmpty"

type ConvertToLocaleParams = {
  amount: number
  currency_code: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  locale?: string
}

export const convertToLocale = ({
  amount,
  currency_code,
  minimumFractionDigits,
  maximumFractionDigits,
  locale = "fa-IR",
}: ConvertToLocaleParams) => {
  if (!currency_code || isEmpty(currency_code)) {
    return amount.toString()
  }

  // IRT is the store's internal currency code, but customers should see
  // the familiar Persian Toman label instead of the ISO code.
  if (currency_code.toUpperCase() === "IRT") {
    const currencyOptions = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency_code,
      minimumFractionDigits,
      maximumFractionDigits,
    }).resolvedOptions()

    return (
      new Intl.NumberFormat(locale, {
        style: "decimal",
        minimumFractionDigits: currencyOptions.minimumFractionDigits,
        maximumFractionDigits: currencyOptions.maximumFractionDigits,
      }).format(amount) + " تومان"
    )
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency_code,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(amount)
}
