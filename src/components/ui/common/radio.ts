import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface RadioProps extends UtilityProps {
  checked?: boolean;
}

export const Radio = styled.input.withConfig({
  shouldForwardProp: shouldForwardProp
}) <RadioProps>`
  appearance: none;
  width: 18px;
  height: 18px;
  background-color: ${({ theme }) => theme.elements.radio.background};
  border: 1px solid ${({ theme }) => theme.elements.radio.border};
  border-radius: 50%;
  cursor: pointer;
  // transition: all 0.2s ease-in-out;
  position: relative;
  box-sizing: border-box;
  margin-right: 5px;
  flex-shrink: 0;

  &:hover {
    background-color: ${({ theme }) => theme.elements.radio.hover.background};
    border-color: ${({ theme }) => theme.elements.radio.hover.border};
  }

  &:focus {
    background-color: ${({ theme }) => theme.elements.radio.focus.background};
    border-color: ${({ theme }) => theme.elements.radio.focus.border};
  }

  &:active {
    background-color: ${({ theme }) => theme.elements.radio.active.background};
    border-color: ${({ theme }) => theme.elements.radio.active.border};
  }

  &:checked {
  background-color: ${({ theme }) => theme.elements.radio.checked.background};
  border-color: ${({ theme }) => theme.elements.radio.checked.border};
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background-color: ${({ theme }) => theme.elements.radio.checked.dot};
    border-radius: 50%;
  }
}

&:disabled {
  background-color: ${({ theme }) => theme.elements.radio.disabled.background};
  border-color: ${({ theme }) => theme.elements.radio.disabled.border};
  cursor: ${({ theme }) => theme.elements.radio.disabled.cursor};
  opacity: ${({ theme }) => theme.elements.radio.disabled.opacity};
}

/* When radio is disabled, make parent label also show not-allowed cursor */
label:has(&:disabled) {
  cursor: ${({ theme }) => theme.elements.radio.disabled.cursor};
  opacity: ${({ theme }) => theme.elements.radio.disabled.opacity};
  display: flex;
  align-items: center;
}

/* When radio is inside a label, make the label clickable with pointer cursor and align items */
label:has(&:not(:disabled)) {
  cursor: pointer;
  display: flex;
  align-items: center;
}

    ${generateUtilityStyles}
`;
