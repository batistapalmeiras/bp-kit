// Libs
import { Save } from 'lucide-react';
// Components
import { Button } from '../../components/Button';
import { PageHeader } from '../../components/PageHeader';
import { useToast } from '../../components/Toast';
// Local
import { Actions, Section, Wrap } from '../ProfilePage/styles';
import { PasswordFields } from './PasswordFields';
import { usePasswordForm } from './usePasswordForm';

interface Props {
  back?: boolean;
}

export function ChangePasswordPage({ back = true }: Props) {
  const { show: showToast, toast } = useToast();
  const { control, submit, isSubmitting } = usePasswordForm(() => showToast('Senha atualizada com sucesso.'));

  return (
    <Wrap>
      <PageHeader title="Alterar senha" back={back} />

      <Section>
        <PasswordFields control={control} />
      </Section>

      <Actions>
        <Button variant="primary" size="md" onClick={submit} loading={isSubmitting}>
          <Save size={16} />
          Salvar nova senha
        </Button>
      </Actions>
      {toast}
    </Wrap>
  );
}
