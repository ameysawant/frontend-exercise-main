import styled from 'styled-components';
import type { UtilityProps } from '../../../styles/grid/grid.types';
import { generateUtilityStyles, shouldForwardProp } from '../../../styles/grid/Grid';

interface ImageContainerProps extends UtilityProps {
  cover?: boolean;
  contain?: boolean;
}

export const ImageContainer = styled.div.withConfig({
  shouldForwardProp: (prop) =>
    shouldForwardProp(prop) && !['cover', 'contain'].includes(prop as string)
}) <ImageContainerProps>`
  width: ${({ theme }) => theme.elements.image.container.width};
  height: ${({ theme }) => theme.elements.image.container.height};
  padding-bottom: ${({ theme }) => theme.elements.image.container.paddingBottom};
  position: ${({ theme }) => theme.elements.image.container.position};
  overflow: ${({ theme }) => theme.elements.image.container.overflow};
  background-color: ${({ theme }) => theme.elements.image.container.background};
  border-radius: ${({ theme }) => theme.elements.image.container.borderRadius};

  img {
    object-fit: ${({ cover, contain, theme }) =>
    cover ? 'cover' : contain ? 'contain' : theme.elements.image.img.objectFit};
  }

  ${generateUtilityStyles}
`;

export const Image = styled.img.withConfig({
  shouldForwardProp: shouldForwardProp
}) <UtilityProps>`
  border-radius: ${({ theme }) => theme.elements.image.img.borderRadius};
  width: ${({ theme }) => theme.elements.image.img.width};
  height: ${({ theme }) => theme.elements.image.img.height};
  object-fit: ${({ theme }) => theme.elements.image.img.objectFit};
  object-position: ${({ theme }) => theme.elements.image.img.objectPosition};
  position: ${({ theme }) => theme.elements.image.img.position};
  top: ${({ theme }) => theme.elements.image.img.top};
  left: ${({ theme }) => theme.elements.image.img.left};

  ${generateUtilityStyles}
`;

export const ImageFluid = styled.img.withConfig({
  shouldForwardProp: shouldForwardProp
}) <UtilityProps>`
  max-width: 100%;
  height: auto;
  display: block;

  ${generateUtilityStyles}
`;