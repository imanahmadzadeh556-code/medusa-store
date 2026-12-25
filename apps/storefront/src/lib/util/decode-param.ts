export const decodeRouteParam = (value: string) => {
  try {
    return decodeURIComponent(value).normalize("NFC")
  } catch {
    return value // malformed input such as "%E0%A4" then 404s instead of 500ing
  }
}
