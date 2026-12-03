// React
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { Save } from 'lucide-react';
// Components
import { useAuthCtx } from '../../hooks/useAuth';
// Local
import {
  ErrorMsg,
  FooterLink,
  Form,
  FormHeader,
  FormSubtitle,
  FormTitle,
  SubmitButton,
  SuccessMsg,
} from '../LoginForm/styles';
import { PasswordFields } from '../ChangePasswordPage/PasswordFields';
import { usePasswordForm } from '../ChangePasswordPage/usePasswordForm';

export interface ResetPasswordFormProps {
  loginPath: string;
}

export function ResetPasswordForm({ loginPath }: ResetPasswordFormProps) {
  const { user, loading, logout } = useAuthCtx();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const { control, submit, isSubmitting } = usePasswordForm(async () => {
    await logout();
    setDone(true);
  });

  const invalidLink = !done && !loading && !user;

  return (
    <>
      <FormHeader>
        <FormTitle>Nova senha</FormTitle>
        <FormSubtitle>Defina uma nova senha para sua conta</FormSubtitle>
      </FormHeader>

      {done && (
        <>
          <SuccessMsg>Senha atualizada com sucesso. Entre novamente com a nova senha.</SuccessMsg>
          <FooterLink type="button" onClick={() => navigate(loginPath)}>
            Ir para o login
          </FooterLink>
        </>
      )}

      {invalidLink && (
        <>
          <ErrorMsg>Este link é inválido ou expirou. Solicite um novo link de recuperação.</ErrorMsg>
          <FooterLink type="button" onClick={() => navigate(loginPath)}>
            Voltar para o login
          </FooterLink>
        </>
      )}

      {!done && !invalidLink && (
        <Form onSubmit={submit}>
          <PasswordFields control={control} autoFocus />
          <SubmitButton
            variant="primary"
            size="lg"
            fullWidth
            type="submit"
            loading={isSubmitting}
            style={{ marginTop: 8 }}
          >
            <Save size={16} />
            Salvar nova senha
          </SubmitButton>
        </Form>
      )}
    </>
  );
}
