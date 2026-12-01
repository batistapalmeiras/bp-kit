// Libs
import styled from 'styled-components';

export const Box = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.base};
  background: ${({ theme }) => theme.colors.surfaceSoft};
  border-radius: ${({ theme }) => theme.rounded.md};
`;

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const Label = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.muted};
`;

export const Subject = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  overflow-wrap: anywhere;
`;

export const Choices = styled.div`
  flex-shrink: 0;
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;
