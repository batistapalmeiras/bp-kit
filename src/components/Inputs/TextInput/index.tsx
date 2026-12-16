// React
import { ChangeEvent, useState } from 'react';
import { FieldPath, FieldValues } from 'react-hook-form';
// Libs
import { Eye, EyeOff } from 'lucide-react';
// Components
import { formatCPF, maskCEP, maskCurrencyInput, maskDate, maskPhone, parseCurrency } from '../../../utils/masks';
import { ControlledBase, InputField } from '../BaseInput';
import { ClearableInput } from '../ClearableInput';
import { InputWrapper } from '../ClearableInput/styles';
import { FieldIconButton } from '../_shared/FieldIconButton';
// Local
import { CurrencyFieldProps, TextFieldProps, TextMask } from './types';

const MASKS: Record<TextMask, (value: string) => string> = {
  phone: maskPhone,
  cpf: formatCPF,
  cep: maskCEP,
  date: maskDate,
};

type Props<T extends FieldValues, N extends FieldPath<T>> = TextFieldProps<T, N> | CurrencyFieldProps<T, N>;

export function TextInput<T extends FieldValues, N extends FieldPath<T>>(props: Props<T, N>) {
  const { label, control, name, wrapperStyle, placeholder, currency, mask, ...rest } = props as TextFieldProps<T, N> & {
    currency?: boolean;
  };
  const isPassword = rest.type === 'password';
  const [showPassword, setShowPassword] = useState(false);

  return (
    <ControlledBase label={label} control={control} name={name} wrapperStyle={wrapperStyle}>
      {(field, error) => {
        const inputProps = {
          ...rest,
          placeholder,
          'aria-invalid': !!error,
          value: currency
            ? maskCurrencyInput(field.value != null && field.value !== '' ? Number(field.value).toFixed(2) : '')
            : (field.value ?? ''),
          onChange: (e: ChangeEvent<HTMLInputElement>) => {
            if (currency) {
              field.onChange(parseCurrency(e.target.value));
            } else if (mask) {
              field.onChange(MASKS[mask](e.target.value));
            } else if (rest.type === 'number') {
              field.onChange(e.target.valueAsNumber);
            } else {
              field.onChange(e.target.value);
            }
          },
          onBlur: field.onBlur,
          ref: field.ref,
        };

        if (!isPassword) {
          return <ClearableInput {...inputProps} clearable={!currency} onClear={() => field.onChange('')} />;
        }

        return (
          <InputWrapper>
            <InputField {...inputProps} type={showPassword ? 'text' : 'password'} style={{ paddingRight: 44 }} />
            <FieldIconButton type="button" tabIndex={-1} onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </FieldIconButton>
          </InputWrapper>
        );
      }}
    </ControlledBase>
  );
}
