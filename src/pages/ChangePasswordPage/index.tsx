// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Save } from 'lucide-react';
// Components
import { Button } from '../../components/Button';
import { PageHeader } from '../../components/PageHeader';
import { useToast } from '../../components/Toast';
// Local
import { useAuthCtx } from '../../hooks/useAuth';
import { Actions, Section, Wrap } from '../ProfilePage/styles';
import { PasswordFields } from './PasswordFields';
import { PasswordFormValues, passwordSchema } from './validators';

interface Props {
  back?: boolean;
}

export function ChangePasswordPage({ back = true }: Props) {
  const { updatePassword } = useAuthCtx();
  const { show: showToast, toast } = useToast();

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

  const onSubmit = async (data: PasswordFormValues) => {
    const err = await updatePassword(data.password);
    if (err) {
      setError('password', { message: err });
      return;
    }
    showToast('Senha atualizada com sucesso.');
    reset();
  };

  return (
    <Wrap>
      <PageHeader title="Alterar senha" back={back} />

      <Section>
        <PasswordFields control={control} />
      </Section>

      <Actions>
        <Button variant="primary" size="md" onClick={handleSubmit(onSubmit)} loading={isSubmitting}>
          <Save size={16} />
          Salvar nova senha
        </Button>
      </Actions>
      {toast}
    </Wrap>
  );
}
