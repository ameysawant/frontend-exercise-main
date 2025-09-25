import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { shouldForwardProp, generateUtilityStyles } from '../../../styles/grid/Grid';

interface UlProps extends UtilityProps {
  bullets?: boolean;
}

export const Ul = styled.ul.withConfig({
  shouldForwardProp: (prop) =>
    shouldForwardProp(prop) && !['bullets'].includes(prop as string)
}) <UlProps>`
    list-style-type: ${props => props.bullets ? 'disc' : 'none'};
    ${props => generateUtilityStyles(props)}
`;

export const Li = styled.li.withConfig({
  shouldForwardProp: shouldForwardProp
}) <UtilityProps>`
    ${props => generateUtilityStyles(props)}
`;
