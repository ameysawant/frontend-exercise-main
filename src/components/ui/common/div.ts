import styled from 'styled-components';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';
import type { UtilityProps } from '../../../styles/grid/grid.types';

export const Div = styled.div.withConfig({
  shouldForwardProp,
}) <UtilityProps>`
  ${generateUtilityStyles}
`;
