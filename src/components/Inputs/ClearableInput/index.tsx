// React
import { InputHTMLAttributes, Ref, useRef } from 'react';
// Libs
import { X } from 'lucide-react';
// Components
import { InputField } from '../BaseInput';
import { FieldIconButton } from '../_shared/FieldIconButton';
// Local
import { InputWrapper } from './styles';

export interface ClearableInputProps extends InputHTMLAttributes<HTMLInputElement> {
  value: string | number;
  onClear: () => void;
  clearable?: boolean;
  ref?: Ref<HTMLInputElement>;
}

const hasValue = (value: string | number) => value !== '' && !(typeof value === 'number' && Number.isNaN(value));

export function ClearableInput({ value, onClear, clearable = true, ref, style, ...rest }: ClearableInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const canClear = clearable && !rest.disabled && !rest.readOnly;

  const setRef = (element: HTMLInputElement | null) => {
    inputRef.current = element;
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  return (
    <InputWrapper>
      <InputField {...rest} value={value} style={canClear ? { paddingRight: 44, ...style } : style} ref={setRef} />
      {canClear && hasValue(value) && (
        <FieldIconButton
          type="button"
          tabIndex={-1}
          aria-label="Limpar"
          onClick={() => {
            onClear();
            inputRef.current?.focus();
          }}
        >
          <X size={18} />
        </FieldIconButton>
      )}
    </InputWrapper>
  );
}
