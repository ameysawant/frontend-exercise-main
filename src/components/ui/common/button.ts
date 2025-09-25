import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface ButtonProps extends UtilityProps {
  disabled?: boolean;
}

export const Button = styled.button.withConfig({
  shouldForwardProp: shouldForwardProp,
}) <ButtonProps>`
  ${generateUtilityStyles}
  
  // Base button styling with theme support
  border: 1px solid ${({ theme }) => theme.elements.button.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background-color: ${({ theme }) => theme.elements.button.background};
  color: ${({ theme }) => theme.elements.button.text};
  font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-size: ${({ theme }) => theme.sizes.xs};
  font-weight: ${({ theme }) => theme.weights.w400};
  font-style: normal;
  letter-spacing: normal;
  text-decoration: none;
  text-transform: none;
  padding: ${({ theme }) => theme.elements.button.padding};
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  outline: none;
  display: inline-block;
  
  &:hover {
    background-color: ${({ theme }) => theme.elements.button.hover.background};
    color: ${({ theme }) => theme.elements.button.hover.text};
    border-color: ${({ theme }) => theme.elements.button.hover.border};
  }

  &:focus {
    background-color: ${({ theme }) => theme.elements.button.focus.background};
    color: ${({ theme }) => theme.elements.button.focus.text};
    border-color: ${({ theme }) => theme.elements.button.focus.border};
  }

  &:active {
    background-color: ${({ theme }) => theme.elements.button.active.background};
    color: ${({ theme }) => theme.elements.button.active.text};
    border-color: ${({ theme }) => theme.elements.button.active.border};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.elements.button.disabled.background};
    color: ${({ theme }) => theme.elements.button.disabled.text};
    border-color: ${({ theme }) => theme.elements.button.disabled.border};
    cursor: ${({ theme }) => theme.elements.button.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.button.disabled.opacity};
    pointer-events: auto;
  }
`;
