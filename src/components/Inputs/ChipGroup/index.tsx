// Local
import { Chip, Chips, Label, Wrap } from './styles';
import { ChipGroupProps } from './types';

export function ChipGroup<T extends string>({ value, onChange, options, label }: ChipGroupProps<T>) {
  const toggle = (item: T) =>
    onChange(value.includes(item) ? value.filter((chosen) => chosen !== item) : [...value, item]);

  return (
    <Wrap>
      {label && <Label>{label}</Label>}
      <Chips role="group" aria-label={label}>
        {options.map((option) => (
          <Chip
            key={option.value}
            type="button"
            aria-pressed={value.includes(option.value)}
            $selected={value.includes(option.value)}
            onClick={() => toggle(option.value)}
          >
            {option.label}
          </Chip>
        ))}
      </Chips>
    </Wrap>
  );
}
