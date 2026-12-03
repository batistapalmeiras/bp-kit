export const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export const firstNameOf = (name: string | undefined) => name?.trim().split(/\s+/)[0] ?? '';
