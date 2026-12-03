// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Local
import { useAuthCtx } from '../../hooks/useAuth';
import { PasswordFormValues, passwordSchema } from './validators';

export function usePasswordForm(onUpdated: () => Promise<string | void> | string | void) {
  const { updatePassword } = useAuthCtx();
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const submit = handleSubmit(async ({ password }) => {
    const error = (await updatePassword(password)) ?? (await onUpdated());
    if (error) {
      setError('password', { message: error });
      return;
    }
    reset();
  });

  return { control, submit, isSubmitting };
}
