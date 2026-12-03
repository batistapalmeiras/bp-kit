// Libs
import styled from 'styled-components';
// Components
import { ErrorText } from '../../BaseInput/styles';
import { choiceIndicator, choiceMark } from '../../_shared/choiceMark';
import { HiddenInput } from '../../_shared/HiddenInput';

export { HiddenInput };

export const Dot = styled.span`
  ${choiceMark}
  border-radius: ${({ theme }) => theme.rounded.full};

  &::after {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: ${({ theme }) => theme.rounded.full};
    background: ${({ theme }) => theme.colors.onPrimary};
    ${choiceIndicator}
  }

  ${HiddenInput}:checked + & {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  ${HiddenInput}:checked + &::after {
    background: ${({ theme }) => theme.colors.primary};
    opacity: 1;
    transform: scale(1);
  }

  ${HiddenInput}[aria-invalid='true'] + & {
    border-color: ${({ theme }) => theme.colors.primaryErrorText};
  }
`;

export const OptionWrapper = styled.label<{ $described?: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: ${({ $described }) => ($described ? 'flex-start' : 'center')};
  gap: ${({ theme }) => theme.spacing.xs};
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.ink};

  &:has(${HiddenInput}:disabled) {
    cursor: not-allowed;
    color: ${({ theme }) => theme.colors.mutedSoft};
  }
`;

export const OptionText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const OptionTitle = styled.span`
  font-weight: 600;
`;

export const OptionDescription = styled.span`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  line-height: ${({ theme }) => theme.typography.caption.lineHeight};
  color: ${({ theme }) => theme.colors.muted};
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const GroupLabel = styled.span`
  display: block;
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: ${({ theme }) => theme.typography.caption.fontWeight};
  line-height: ${({ theme }) => theme.typography.caption.lineHeight};
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: ${({ theme }) => theme.spacing.base};
`;

export const GroupError = styled(ErrorText)`
  display: block;
  margin-top: ${({ theme }) => theme.spacing.xs};
`;
