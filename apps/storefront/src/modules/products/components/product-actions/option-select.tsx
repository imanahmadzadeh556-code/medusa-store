import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React, { memo } from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (optionId: string, value: string) => void
  title: string
  name: string
  disabled: boolean
  disabledValues?: ReadonlySet<string>
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  name,
  "data-testid": dataTestId,
  disabled,
  disabledValues,
}) => {
  const optionValues = option.values ?? []

  return (
    <fieldset className="flex flex-col gap-y-3" disabled={disabled}>
      <legend className="text-sm mb-3">یک {title} را انتخاب کنید</legend>
      <div
        className="flex flex-wrap justify-between gap-2"
        data-testid={dataTestId}
      >
        {optionValues.map((optionValue, index) => {
          const v = optionValue.value
          const isOptionDisabled = disabledValues?.has(v) ?? false
          const id = `${name}-${optionValue.id || index}`.replace(
            /[^A-Za-z0-9_-]/g,
            "-"
          )
          return (
            <div key={optionValue.id || index} className="flex-1">
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={v === current}
                disabled={isOptionDisabled}
                onChange={() => updateOption(option.id, v)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={clx(
                  "flex items-center justify-center border-ui-border-base bg-ui-bg-subtle border text-small-regular h-10 rounded-rounded p-2 transition-shadow ease-in-out duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-1 peer-disabled:cursor-not-allowed",
                  {
                    "cursor-pointer": !isOptionDisabled,
                    "border-ui-border-interactive":
                      v === current && !isOptionDisabled,
                    "hover:shadow-elevation-card-rest":
                      v !== current && !isOptionDisabled && !disabled,
                    "bg-ui-bg-disabled text-ui-fg-disabled opacity-50 line-through border-dashed cursor-not-allowed":
                      isOptionDisabled,
                  }
                )}
                data-testid="option-button"
              >
                {v}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default memo(OptionSelect)
