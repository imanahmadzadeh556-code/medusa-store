export function toPersianNumber(num: number) {
  return new Intl.NumberFormat("fa-IR", {
    style: "decimal",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(num)
}
