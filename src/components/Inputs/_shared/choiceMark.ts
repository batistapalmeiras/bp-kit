// Libs
import { css } from 'styled-components';
// Local
import { HiddenInput } from './HiddenInput';

export const choiceMark = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.canvas};
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;

  ${HiddenInput}:hover:not(:disabled) + & {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  ${HiddenInput}:focus-visible + & {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primaryDisabled};
  }

  ${HiddenInput}:disabled + & {
    opacity: 0.5;
  }
`;

export const choiceIndicator = css`
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 0.1s ease, transform 0.1s ease;
`;
