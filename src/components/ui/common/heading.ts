import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface HeadingProps extends UtilityProps {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export const Heading = styled.h2.withConfig({
    shouldForwardProp: (prop) => shouldForwardProp(prop) && ![
        'level'
    ].includes(prop as string),
}) <HeadingProps>`
  ${generateUtilityStyles}
  
  line-height: 1.2;

  // Font properties with theme support
  color: ${({ theme }) => theme.elements.heading.color};
  background-color: ${({ theme }) => theme.elements.heading.background};
  font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-weight: ${({ theme }) => theme.weights.w400};
  font-style: normal;
  
  // Spacing properties
  letter-spacing: normal;
  
  // Text styling properties
  text-decoration: none;
  text-transform: none;
  
  // Special fontSize handling for heading levels
  font-size: ${({ level, theme }) => {
        switch (level) {
            case 1: return theme.sizes.xxxl;  // H1 = largest
            case 2: return theme.sizes.xxl;   // H2 = second largest
            case 3: return theme.sizes.xl;    // H3 = medium-large
            case 4: return theme.sizes.lg;    // H4 = medium
            case 5: return theme.sizes.md;    // H5 = smaller
            case 6: return theme.sizes.sm;    // H6 = smallest
            default: return theme.sizes.xl;   // Default if no level specified
        }
    }};
`;