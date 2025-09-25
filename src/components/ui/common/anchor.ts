import styled from 'styled-components';
import { Link } from 'react-router-dom';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface AnchorProps extends UtilityProps {
  underline?: boolean;
  disabled?: boolean;
  button?: boolean;

  // Anchor-specific properties
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  download?: boolean | string;
}

export const Anchor = styled(Link).withConfig({
  shouldForwardProp: (prop) =>
    shouldForwardProp(prop) && ![
      'underline', 'disabled', 'target', 'rel', 'download', 'button'
    ].includes(prop as string)
}) <AnchorProps>`
  ${generateUtilityStyles}
  display: inline-block;
  border-radius: ${({ theme }) => theme.borderRadius.sm};

  // Base anchor styling
  cursor: pointer;
  transition: color 0.2s ease-in-out;
  
  // Font properties with theme support
  color: ${({ theme }) => theme.elements.anchor.color};
  background-color: transparent;
  font-family: ${({ theme }) => theme.fonts.fontRegular.family};
  font-size: ${({ theme }) => theme.sizes.sm};
  font-weight: ${({ theme }) => theme.weights.w400};
  font-style: normal;
  
  // Spacing properties
  letter-spacing: normal;
  
  // Text styling properties with special underline logic
  text-decoration: ${({ underline }) => underline ? 'underline' : 'none'};
  text-transform: none;

  // Hover state
  &:hover {
    color: ${({ theme }) => theme.elements.anchor.hover.color};
  }

  // Focus state
  &:focus {
    color: ${({ theme }) => theme.elements.anchor.focus.color};
  }

  // Active state
  &:active {
    color: ${({ theme }) => theme.elements.anchor.active.color};
  }

    // Button styling
  ${({ button, theme }) => button && `
    background-color: ${theme.colors.anchorButtonBgColor};
    color: ${theme.colors.anchorButtonTextColor};
    border: 1px solid ${theme.colors.anchorButtonBorderColor};
    padding: .55rem 1rem;
    border-radius: ${theme.borderRadius.sm};

    &:hover,
    &:focus,
    &:active {
      background-color: ${theme.colors.anchorButtonHoverBgColor};
      color: ${theme.colors.anchorButtonTextColor};
    }
  `}

  // Disabled state
  ${({ disabled, theme }) => disabled && `
    color: ${theme.elements.anchor.disabled.color};
    cursor: not-allowed;
    opacity: 0.6;
    
    &:hover, &:focus, &:active {
      color: ${theme.elements.anchor.disabled.color};
    }
  `}
`;
