// Libs
import styled from 'styled-components';

export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const Label = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: ${({ theme }) => theme.typography.caption.fontWeight};
  line-height: ${({ theme }) => theme.typography.caption.lineHeight};
  color: ${({ theme }) => theme.colors.muted};
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const Chip = styled.button<{ $selected: boolean }>`
  min-height: 40px;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme, $selected }) => ($selected ? 'transparent' : theme.colors.hairline)};
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme, $selected }) => ($selected ? theme.gradients.primary : theme.colors.canvas)};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.buttonSm.fontSize};
  font-weight: 600;
  color: ${({ theme, $selected }) => ($selected ? theme.colors.onPrimary : theme.colors.ink)};
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s;
`;
