import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface ParagraphProps extends UtilityProps { }

export const Paragraph = styled.p.withConfig({
  shouldForwardProp: shouldForwardProp,
}) <ParagraphProps>`
  ${generateUtilityStyles}
  
  line-height: 1.6;
  margin: 0;

  // Font properties with theme support
  color: ${({ theme }) => theme.elements.paragraph.color};
  background-color: ${({ theme }) => theme.elements.paragraph.background};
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
