import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface LabelProps extends UtilityProps {
  // Label-specific properties
  htmlFor?: string;
  required?: boolean;
}

export const Label = styled.label.withConfig({
  shouldForwardProp: (prop) => shouldForwardProp(prop) && ![
    'htmlFor', 'required'
  ].includes(prop as string),
}) <LabelProps>`
  ${generateUtilityStyles}
  
  // Base label styling
  display: inline-block;
  cursor: pointer;
  
  // Font properties with theme support
  color: ${({ theme }) => theme.elements.label.color};
  background-color: ${({ theme }) => theme.elements.label.background};
  font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-size: ${({ theme }) => theme.sizes.xs};
  font-weight: ${({ theme }) => theme.weights.w400};
  font-style: normal;
  
  // Spacing properties
  letter-spacing: normal;
  
  // Text styling properties
  text-decoration: none;
  text-transform: none;
`;
