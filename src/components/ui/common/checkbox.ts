import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface CheckboxProps extends UtilityProps {
  checked?: boolean;
}

export const Checkbox = styled.input.withConfig({
  shouldForwardProp
}) <CheckboxProps>`
  appearance: none;
  width: 18px;
  height: 18px;
  background-color: ${({ theme }) => theme.elements.checkbox.background};
  border: 1px solid ${({ theme }) => theme.elements.checkbox.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  cursor: pointer;
  // transition: all 0.2s ease-in-out;
  position: relative;
  margin-right: 5px;
  flex-shrink: 0;

  &:hover {
    background-color: ${({ theme }) => theme.elements.checkbox.hover.background};
    border-color: ${({ theme }) => theme.elements.checkbox.hover.border};
  }

  &:focus {
    background-color: ${({ theme }) => theme.elements.checkbox.focus.background};
    border-color: ${({ theme }) => theme.elements.checkbox.focus.border};
  }

  &:active {
    background-color: ${({ theme }) => theme.elements.checkbox.active.background};
    border-color: ${({ theme }) => theme.elements.checkbox.active.border};
  }

    &:checked {
    background-color: ${({ theme }) => theme.elements.checkbox.checked.background};
    border-color: ${({ theme }) => theme.elements.checkbox.checked.border};
    
    &::after {
      content: '';
      position: absolute;
      background-image: url(${({ theme }) => theme.elements.checkbox.checked.checkmark});
      background-repeat: no-repeat;
      background-position: center;
      background-size: 80%;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
    }
  }

  &:disabled {
    background-color: ${({ theme }) => theme.elements.checkbox.disabled.background};
    border-color: ${({ theme }) => theme.elements.checkbox.disabled.border};
    cursor: ${({ theme }) => theme.elements.checkbox.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.checkbox.disabled.opacity};
  }
  
  /* When checkbox is disabled, make parent label also show not-allowed cursor */
  label:has(&:disabled) {
    cursor: ${({ theme }) => theme.elements.checkbox.disabled.cursor};
    opacity: ${({ theme }) => theme.elements.checkbox.disabled.opacity};
    display: flex;
    align-items: center;
  }

  /* When checkbox is inside a label, make the label clickable with pointer cursor and align items */
  label:has(&:not(:disabled)) {
    cursor: pointer;
    display: flex;
    align-items: center;
  }

  ${generateUtilityStyles}
`;
