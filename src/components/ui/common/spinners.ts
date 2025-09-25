import styled, { keyframes } from "styled-components";
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface SpinnerProps extends UtilityProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speed?: 'slow' | 'normal' | 'fast';
}

// Size mappings
const sizeMap = {
  sm: '1rem',     // 16px
  md: '1.5rem',   // 24px
  lg: '2rem',     // 32px
  xl: '2.5rem',   // 40px
};

// Speed mappings
const speedMap = {
  slow: '2s',
  normal: '1s',
  fast: '0.5s',
};

// Keyframe animation for spinning
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Simple Circle Spinner
export const Spinner = styled.div.withConfig({
  shouldForwardProp: shouldForwardProp
}) <SpinnerProps>`
  display: inline-block;
  width: ${({ size = 'md' }) => sizeMap[size]};
  height: ${({ size = 'md' }) => sizeMap[size]};
  border: 2px solid ${({ theme }) => theme.elements.spinner.border};
  border-radius: 50%;
  border-top-color: ${({ theme }) => theme.elements.spinner.color};
  animation: ${spin} ${({ speed = 'normal' }) => speedMap[speed]} linear infinite;
  
  ${generateUtilityStyles}
`;

// Loading text component (optional, can be used with spinner)
export const LoadingText = styled.span.withConfig({
  shouldForwardProp: shouldForwardProp
}) <UtilityProps>`
  margin-left: 0.5rem;
  color: ${({ theme }) => theme.elements.spinner.text};
  font-size: ${({ theme }) => theme.sizes.sm};
  
  ${generateUtilityStyles}
`;

// Centered spinner container (utility component)
export const SpinnerContainer = styled.div.withConfig({
  shouldForwardProp: shouldForwardProp
}) <UtilityProps & { fullHeight?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ fullHeight }) => fullHeight && `
    height: 100vh;
    width: 100%;
  `}
  
  ${generateUtilityStyles}
`;