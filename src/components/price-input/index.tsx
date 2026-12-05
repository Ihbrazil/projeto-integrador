import { Controller, type Control } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import type { FormProduct } from '../../pages/form-product/types';

type PriceInputProps = {
  control: Control<FormProduct>;
};

export default function PriceInput({ control }: PriceInputProps) {
  return (
    <Controller
      name="price"
      control={control}
      defaultValue=""
      render={({ field }) => (
        <NumericFormat
          name={field.name}
          value={field.value}
          getInputRef={field.ref}
          onBlur={field.onBlur}
          onValueChange={(values) => field.onChange(values.value)}
          valueIsNumericString
          thousandSeparator="."
          decimalSeparator=","
          decimalScale={2}
          fixedDecimalScale
          allowNegative={false}
          prefix="R$ "
          inputMode="decimal"
          className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
          placeholder="Preço"
          aria-label="Preço"
        />
      )}
    />
  );
}
