// Libs
import styled from 'styled-components';
// Components
import { choiceIndicator, choiceMark } from '../../_shared/choiceMark';
import { HiddenInput } from '../../_shared/HiddenInput';

export { HiddenInput };

export const Box = styled.span`
  ${choiceMark}
  border-radius: ${({ theme }) => theme.rounded.xs};

  svg {
    width: 13px;
    height: 13px;
    color: ${({ theme }) => theme.colors.onPrimary};
    ${choiceIndicator}
  }

  ${HiddenInput}:checked + & {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  ${HiddenInput}:checked + & svg {
    opacity: 1;
    transform: scale(1);
  }

  ${HiddenInput}[aria-invalid='true']:not(:checked) + & {
    border-color: ${({ theme }) => theme.colors.primaryErrorText};
  }
`;

export const Wrapper = styled.label`
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  line-height: 20px;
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
