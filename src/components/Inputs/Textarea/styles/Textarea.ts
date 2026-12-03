// Libs
import styled from 'styled-components';
// Components
import { fieldBase } from '../../BaseInput/styles';

export const TextareaField = styled.textarea`
  ${fieldBase}
  min-height: 140px;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  resize: vertical;
  box-sizing: border-box;

  &:focus {
    padding: calc(${({ theme }) => theme.spacing.sm} - 1px) calc(${({ theme }) => theme.spacing.md} - 1px);
  }
`;
