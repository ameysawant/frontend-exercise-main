import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface InputProps extends UtilityProps {
  autoComplete?: string;
}

export const Input = styled.input.withConfig({
  shouldForwardProp: shouldForwardProp
}) <InputProps>`
  background-color: ${({ theme }) => theme.elements.input.background};
  border: 1px solid ${({ theme }) => theme.elements.input.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.elements.input.text};
  padding: ${({ theme }) => theme.elements.input.padding};
  font-size: ${({ theme }) => theme.sizes.xs};
  transition: all 0.2s ease-in-out;
  width: 100%;
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.elements.input.placeholder};
  }

  &:hover {
    background-color: ${({ theme }) => theme.elements.input.hover.background};
    border-color: ${({ theme }) => theme.elements.input.hover.border};
    color: ${({ theme }) => theme.elements.input.hover.text};
  }

  &:focus {
    background-color: ${({ theme }) => theme.elements.input.focus.background};
    border-color: ${({ theme }) => theme.elements.input.focus.border};
  }

    &:read-only {
    background-color: ${({ theme }) => theme.elements.input.readonly.background};
    color: ${({ theme }) => theme.elements.input.readonly.text};
    border-color: ${({ theme }) => theme.elements.input.readonly.border};
    cursor: ${({ theme }) => theme.elements.input.readonly.cursor};
    opacity: ${({ theme }) => theme.elements.input.readonly.opacity};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.elements.input.disabled.background};
    color: ${({ theme }) => theme.elements.input.disabled.text};
    border-color: ${({ theme }) => theme.elements.input.disabled.border};
    cursor: ${({ theme }) => theme.elements.input.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.input.disabled.opacity};
  }



    ${generateUtilityStyles}
`;
