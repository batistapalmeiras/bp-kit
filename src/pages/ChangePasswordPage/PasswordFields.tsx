// React
import { Control } from 'react-hook-form';
// Components
import { TextInput } from '../../components/Inputs/TextInput';
// Local
import { PasswordFormValues } from './validators';

interface Props {
  control: Control<PasswordFormValues>;
  autoFocus?: boolean;
}

export function PasswordFields({ control, autoFocus }: Props) {
  return (
    <>
      <TextInput
        label="Nova senha"
        control={control}
        name="password"
        type="password"
        autoFocus={autoFocus}
        placeholder="Mínimo 6 caracteres"
      />
      <TextInput
        label="Confirmar nova senha"
        control={control}
        name="confirmPassword"
        type="password"
        placeholder="Repita a nova senha"
      />
    </>
  );
}
