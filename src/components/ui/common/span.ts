import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface SpanProps extends UtilityProps { }

export const Span = styled.span.withConfig({
    shouldForwardProp: shouldForwardProp,
}) <SpanProps>`
  ${generateUtilityStyles}

  // Font properties with theme support
  color: ${({ theme }) => theme.elements.span.color};
  background-color: ${({ theme }) => theme.elements.span.background};
  font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-size: ${({ theme }) => theme.sizes.sm};
  font-weight: ${({ theme }) => theme.weights.w400};
  font-style: normal;
  
  // Spacing properties
  letter-spacing: normal;
  
  // Text styling properties
  text-decoration: none;
  text-transform: none;
`;
