import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface SelectProps extends UtilityProps { }

interface OptionProps extends UtilityProps {
  disabled?: boolean;
}

export const Option = styled.option.withConfig({
  shouldForwardProp: shouldForwardProp
}) <OptionProps>`
  padding: 8px 12px;
  width: 100%;
  background-color: ${({ theme }) => theme.elements.select.option.background};
  color: ${({ theme }) => theme.elements.select.option.text};
  // font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.elements.select.option.hover.background};
    color: ${({ theme }) => theme.elements.select.option.hover.text};
  }

  // &:checked {
  //   background-color: ${({ theme }) => theme.elements.select.option.checked.background};
  //   color: ${({ theme }) => theme.elements.select.option.checked.text};
  // }

  &:disabled {
    background-color: ${({ theme }) => theme.elements.select.disabled.background};
    color: ${({ theme }) => theme.elements.select.disabled.text};
    cursor: ${({ theme }) => theme.elements.select.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.select.disabled.opacity};
  }

    ${generateUtilityStyles}
`;

export const Select = styled.select.withConfig({
  shouldForwardProp: shouldForwardProp
}) <SelectProps>`
  appearance: none;
  background-color: ${({ theme }) => theme.elements.select.background};
  background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right .5rem center;

  border: 1px solid ${({ theme }) => theme.elements.select.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.elements.select.text};
  padding: ${({ theme }) => theme.elements.select.padding};
  // font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-size: ${({ theme }) => theme.sizes.xs};
  transition: all 0.2s ease-in-out;
  width: 100%;
  cursor: pointer;
  outline: none;

  &:hover {
    background-color: ${({ theme }) => theme.elements.select.hover.background};
    border-color: ${({ theme }) => theme.elements.select.hover.border};
    color: ${({ theme }) => theme.elements.select.hover.text};
  }

  &:focus {
    background-color: ${({ theme }) => theme.elements.select.focus.background};
    border-color: ${({ theme }) => theme.elements.select.focus.border};
  }

  &:active {
    background-color: ${({ theme }) => theme.elements.select.active.background};
    border-color: ${({ theme }) => theme.elements.select.active.border};
    color: ${({ theme }) => theme.elements.select.active.text};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.elements.select.disabled.background};
    color: ${({ theme }) => theme.elements.select.disabled.text};
    border-color: ${({ theme }) => theme.elements.select.disabled.border};
    cursor: ${({ theme }) => theme.elements.select.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.select.disabled.opacity};
  }

    ${generateUtilityStyles}
`;
