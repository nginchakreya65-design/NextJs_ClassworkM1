import { RadioGroup } from "@/components/ui/radio-group";
import type { RadioGroupProps } from "./product-detail";
import SizeOption from "./SizeOption";

export const SizeRadioGroup = ({ field, options }: RadioGroupProps) => (
  <RadioGroup
    name={field.name}
    value={String(field.value ?? "")}
    onValueChange={field.onChange}
    onBlur={field.onBlur}
    className="flex flex-wrap gap-2"
  >
    {options?.map((option) => (
      <SizeOption key={option.id} {...option} />
    ))}
  </RadioGroup>
);