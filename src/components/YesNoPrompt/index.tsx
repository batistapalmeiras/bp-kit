// Libs
import { Check, X } from 'lucide-react';
// Local
import { IconButton } from '../IconButton';
import { Box, Choices, Label, Subject, Text } from './styles';

interface Props {
  label: string;
  subject: string;
  value?: boolean | null;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  yesLabel?: string;
  noLabel?: string;
}

export function YesNoPrompt({ label, subject, value = null, onChange, disabled, yesLabel = 'Sim', noLabel = 'Não' }: Props) {
  return (
    <Box>
      <Text>
        <Label>{label}</Label>
        <Subject>{subject}</Subject>
      </Text>
      <Choices>
        <IconButton
          icon={<Check size={18} />}
          iconPosition="center"
          variant={value === true ? 'primary' : 'secondary'}
          title={yesLabel}
          aria-label={yesLabel}
          aria-pressed={value === true}
          disabled={disabled}
          onClick={() => onChange(true)}
        />
        <IconButton
          icon={<X size={18} />}
          iconPosition="center"
          variant={value === false ? 'danger' : 'secondary'}
          title={noLabel}
          aria-label={noLabel}
          aria-pressed={value === false}
          disabled={disabled}
          onClick={() => onChange(false)}
        />
      </Choices>
    </Box>
  );
}
