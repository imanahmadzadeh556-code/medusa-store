"use client"

import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { notifyCartUpdated } from "@lib/util/cart-events"
import { isVariantInStock } from "@lib/util/inventory"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import Divider from "@modules/common/components/divider"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { useParams } from "next/navigation"
import {
  SubmitEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

type NormalizedVariant = {
  variant: HttpTypes.StoreProductVariant
  options: Record<string, string>
  inStock: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
): Record<string, string> => {
  return (
    variantOptions?.reduce((acc: Record<string, string>, varopt) => {
      if (varopt.option_id) acc[varopt.option_id] = varopt.value
      return acc
    }, {}) ?? {}
  )
}

const areOptionsEqual = (
  a: Record<string, string>,
  b: Record<string, string | undefined>
): boolean => {
  let definedBCount = 0

  for (const [key, value] of Object.entries(b)) {
    if (value !== undefined) {
      definedBCount++
      if (a[key] !== value) {
        return false
      }
    }
  }

  return Object.keys(a).length === definedBCount
}

const matchesOptionPrefix = (
  variantOptions: Record<string, string>,
  orderedOptions: HttpTypes.StoreProductOption[],
  current: Record<string, string | undefined>,
  upToIndex: number
): boolean => {
  for (let i = 0; i < upToIndex; i++) {
    const optionId = orderedOptions[i].id
    const selected = current[optionId]
    if (selected !== undefined && variantOptions[optionId] !== selected) {
      return false
    }
  }
  return true
}

const getDefaultVariant = (product: HttpTypes.StoreProduct) =>
  product.variants?.find(isVariantInStock) ?? product.variants?.[0]

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  // Preselected on the server so the form posts a valid variant without JavaScript.
  // The page is statically rendered, so `?v_id=` is applied after hydration.
  const [options, setOptions] = useState<Record<string, string | undefined>>(
    () => optionsAsKeymap(getDefaultVariant(product)?.options ?? null)
  )
  const [isUrlVariantApplied, setIsUrlVariantApplied] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const countryCode = useParams().countryCode as string

  const orderedOptions = useMemo(() => product.options ?? [], [product.options])

  const variantsWithOptions = useMemo<NormalizedVariant[]>(
    () =>
      (product.variants ?? []).map((variant) => ({
        variant,
        options: optionsAsKeymap(variant.options),
        inStock: isVariantInStock(variant),
      })),
    [product.variants]
  )

  const selectedVariant = useMemo(() => {
    if (variantsWithOptions.length === 0) {
      return undefined
    }

    return variantsWithOptions.find((entry) =>
      areOptionsEqual(entry.options, options)
    )?.variant
  }, [variantsWithOptions, options])

  const isValidVariant = !!selectedVariant

  // Disable option values that have no variant matching preceding selections.
  // Cascading from top to bottom guarantees every variant remains reachable.
  const disabledValuesByOption = useMemo(() => {
    const result: Record<string, Set<string>> = {}

    orderedOptions.forEach((option, index) => {
      const availableValues = new Set<string>()

      for (const entry of variantsWithOptions) {
        const value = entry.options[option.id]
        if (
          value !== undefined &&
          matchesOptionPrefix(entry.options, orderedOptions, options, index)
        ) {
          availableValues.add(value)
        }
      }

      const disabledValues = new Set<string>()
      for (const optionValue of option.values ?? []) {
        if (!availableValues.has(optionValue.value)) {
          disabledValues.add(optionValue.value)
        }
      }

      result[option.id] = disabledValues
    })

    return result
  }, [orderedOptions, variantsWithOptions, options])

  // Update the selected option; if the full combination doesn't exist, snap to the
  // closest valid variant matching preceding options (preferring preserved choices and stock).
  const setOptionValue = useCallback(
    (optionId: string, value: string) => {
      setOptions((prev) => {
        const candidate: Record<string, string | undefined> = {
          ...prev,
          [optionId]: value,
        }

        if (
          variantsWithOptions.some((entry) =>
            areOptionsEqual(entry.options, candidate)
          )
        ) {
          return candidate
        }

        const changedIndex = orderedOptions.findIndex(
          (opt) => opt.id === optionId
        )
        const matchingEntries = variantsWithOptions.filter(
          (entry) =>
            entry.options[optionId] === value &&
            (changedIndex < 0 ||
              matchesOptionPrefix(
                entry.options,
                orderedOptions,
                candidate,
                changedIndex
              ))
        )

        if (matchingEntries.length === 0) {
          return candidate
        }

        let best = matchingEntries[0]
        let bestScore = -1

        for (const entry of matchingEntries) {
          let score = entry.inStock ? 1 : 0
          for (
            let i = Math.max(changedIndex + 1, 0);
            i < orderedOptions.length;
            i++
          ) {
            const id = orderedOptions[i].id
            if (prev[id] !== undefined && entry.options[id] === prev[id]) {
              score += 2
            }
          }

          if (score > bestScore) {
            bestScore = score
            best = entry
          }
        }

        return best.options
      })
    },
    [orderedOptions, variantsWithOptions]
  )

  useEffect(() => {
    const variantId = new URLSearchParams(window.location.search).get("v_id")
    const entry = variantsWithOptions.find(
      (item) => item.variant.id === variantId
    )
    if (entry) {
      setOptions(entry.options)
    }
    setIsUrlVariantApplied(true)
  }, [variantsWithOptions])

  useEffect(() => {
    if (!isUrlVariantApplied) {
      return
    }

    const params = new URLSearchParams(window.location.search)
    const value = selectedVariant?.id ?? null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    const query = params.toString()
    const nextUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname
    window.history.replaceState(null, "", nextUrl)
  }, [selectedVariant, isUrlVariantApplied])

  const inStock = useMemo(
    () => isVariantInStock(selectedVariant),
    [selectedVariant]
  )

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return null

    setError(null)
    setIsAdding(true)
    try {
      await addToCart({
        variantId: selectedVariant.id,
        quantity: 1,
        countryCode,
      })
      notifyCartUpdated()
    } catch {
      setError("افزودن به سبد خرید ممکن نشد. لطفاً دوباره امتحان کنید.")
    } finally {
      setIsAdding(false)
    }
  }

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    handleAddToCart()
  }

  return (
    <>
      <div className="flex flex-col gap-y-2" ref={actionsRef}>
        <form
          method="post"
          action={`/${countryCode}/cart/add`}
          onSubmit={handleSubmit}
          className="flex flex-col gap-y-2"
          {...{
            toolname: "add_to_cart",
            tooldescription:
              "Add the selected product variant to the shopping cart",
          }}
        >
          <input type="hidden" name="product_id" value={product.id} />
          <input
            type="hidden"
            name="variant_id"
            value={isValidVariant ? selectedVariant?.id ?? "" : ""}
          />
          <input type="hidden" name="quantity" value="1" />
          <div>
            {variantsWithOptions.length > 1 && (
              <div className="flex flex-col gap-y-4">
                {orderedOptions.map((option) => {
                  return (
                    <div key={option.id}>
                      <OptionSelect
                        option={option}
                        current={options[option.id]}
                        updateOption={setOptionValue}
                        title={option.title ?? ""}
                        name={`options[${option.id}]`}
                        data-testid="product-options"
                        disabled={!!disabled || isAdding}
                        disabledValues={disabledValuesByOption[option.id]}
                      />
                    </div>
                  )
                })}
                <Divider />
              </div>
            )}
          </div>

          <ProductPrice product={product} variant={selectedVariant} />

          {selectedVariant && isValidVariant && (
            <p
              className="text-small-regular text-ui-fg-subtle"
              data-testid="product-availability"
            >
              {inStock ? "موجود" : "ناموجود"}
            </p>
          )}

          <Button
            type="submit"
            disabled={
              !inStock ||
              !selectedVariant ||
              !!disabled ||
              isAdding ||
              !isValidVariant
            }
            variant="primary"
            className="w-full h-10"
            isLoading={isAdding}
            data-testid="add-product-button"
          >
            {!selectedVariant
              ? "یک گزینه را انتخاب کنید"
              : !inStock || !isValidVariant
              ? "ناموجود"
              : "افزودن به سبد خرید"}
          </Button>
          {error && (
            <p className="text-medium-regular text-rose-500" role="alert">
              {error}
            </p>
          )}
        </form>
        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          error={error}
          show={!inView}
          optionsDisabled={!!disabled || isAdding}
          disabledValuesByOption={disabledValuesByOption}
        />
      </div>
    </>
  )
}
