// React
import { useRef } from 'react';
// Libs
import { Search, X } from 'lucide-react';
// Local
import { ClearButton, Field, Wrapper } from './styles';
import { SearchInputProps } from './types';

export function SearchInput({ value, onChange, placeholder, size = 'md', autoFocus }: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Wrapper>
      <Search size={16} />
      <Field
        ref={inputRef}
        $size={size}
        placeholder={placeholder}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <ClearButton
          type="button"
          tabIndex={-1}
          aria-label="Limpar"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
        >
          <X size={16} />
        </ClearButton>
      )}
    </Wrapper>
  );
}
