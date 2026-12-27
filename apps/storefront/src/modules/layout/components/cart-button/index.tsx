import { retrieveCart } from "@lib/data/cart"
import CartDropdown from "../cart-dropdown"

export default async function CartButton() {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  const cart = await retrieveCart().catch(() => null)

  return <CartDropdown cart={cart} />
}
