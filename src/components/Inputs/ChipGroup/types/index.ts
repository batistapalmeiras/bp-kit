export interface ChipGroupOption<T extends string> {
  value: T;
  label: string;
}

export interface ChipGroupProps<T extends string> {
  value: T[];
  onChange: (value: T[]) => void;
  options: ChipGroupOption<T>[];
  label?: string;
}
