import styled, { css } from 'styled-components';
import {
  breakpoints,
  containerMaxWidths,
  type Breakpoint,
  type ColumnSize,
  type ResponsiveValue,
  type ContainerProps,
  type RowProps,
  type ColProps,
  type UtilityProps
} from './grid.types';

// Configuration
const gutter = '1rem';
const defaultBorder = '1px solid #dddddd !important;';

// Helper Functions
const shouldForwardProp = (prop: string) => {
  const gridAndUtilityProps = [
    'fluid', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'order', 'offset', 'noGutters',
    'd', 'flexDirection', 'flexWrap', 'justifyContent', 'alignItems', 'alignContent', 'alignSelf', 'flexGrow', 'flexShrink', 'flexFill',
    'textAlign', 'w', 'h', 'm', 'mt', 'mr', 'mb', 'ml', 'mx', 'my', 'p', 'pt', 'pr', 'pb', 'pl', 'px', 'py',
    'border', 'borderTop', 'borderRight', 'borderBottom', 'borderLeft', 'overflow', 'overflowX', 'overflowY'
  ];
  return !gridAndUtilityProps.includes(prop);
};

const generateResponsive = (breakpoint: Breakpoint, styles: string) => {
  if (breakpoint === 'xs') return styles;
  return `@media (min-width: ${breakpoints[breakpoint]}) { ${styles} }`;
};

const generateColumn = (size: ColumnSize) => {
  if (size === 'auto') {
    return `
      flex: 0 0 auto;
      width: auto;
      max-width: 100%;
    `;
  }

  const percentage = (size / 12) * 100;
  return `
    flex: 0 0 ${percentage}%;
    max-width: ${percentage}%;
  `;
};

const generateOffset = (size: number) => {
  if (size === 0) return 'margin-left: 0;';
  const percentage = (size / 12) * 100;
  return `margin-left: ${percentage}%;`;
};

const generateOrder = (order: number | 'first' | 'last') => {
  if (order === 'first') return 'order: -1;';
  if (order === 'last') return 'order: 13;';
  return `order: ${order};`;
};

// Container max-widths generator
const generateContainerMaxWidths = (fluid?: boolean | Breakpoint) => {
  if (fluid === true) return '';

  let styles: string[] = [];

  if (typeof fluid === 'string') {
    const breakpointEntries = Object.entries(containerMaxWidths);
    const targetIndex = breakpointEntries.findIndex(([bp]) => bp === fluid);

    if (targetIndex === -1) {
      styles = Object.entries(containerMaxWidths)
        .map(([breakpoint, maxWidth]) =>
          generateResponsive(breakpoint as Breakpoint, `max-width: ${maxWidth};`)
        );
    } else {
      styles = breakpointEntries
        .slice(targetIndex)
        .map(([breakpoint, maxWidth]) =>
          generateResponsive(breakpoint as Breakpoint, `max-width: ${maxWidth};`)
        );
    }
  } else {
    styles = Object.entries(containerMaxWidths)
      .map(([breakpoint, maxWidth]) =>
        generateResponsive(breakpoint as Breakpoint, `max-width: ${maxWidth};`)
      );
  }

  return css`${styles.join('\n')}`;
};

// Responsive columns generator
const generateResponsiveColumns = (props: ColProps) => {
  const styles = Object.entries(breakpoints)
    .filter(([breakpoint]) => props[breakpoint as Breakpoint] !== undefined)
    .map(([breakpoint]) => {
      const size = props[breakpoint as Breakpoint];
      return generateResponsive(breakpoint as Breakpoint, generateColumn(size!));
    })
    .filter(Boolean)
    .join('\n');

  return css`${styles}`;
};

// Utility generators
const generateResponsiveStyles = <T>(
  value: ResponsiveValue<T> | undefined,
  styleGenerator: (val: T, bp?: Breakpoint) => string
) => {
  if (!value) return '';

  if (typeof value === 'object' && value !== null) {
    return Object.entries(value as Record<string, T>)
      .map(([breakpoint, val]) => {
        if (val !== undefined) {
          return generateResponsive(breakpoint as Breakpoint, styleGenerator(val, breakpoint as Breakpoint));
        }
        return '';
      })
      .filter(Boolean)
      .join('\n');
  }

  return styleGenerator(value as T);
};

// Style generators for each utility type
const displayStyleGenerator = (val: string) => `display: ${val === 'flex' ? 'flex' : val} !important;`;

const flexDirectionStyleGenerator = (val: string) => {
  const flexValues = {
    'row': 'row',
    'column': 'column',
    'row-reverse': 'row-reverse',
    'column-reverse': 'column-reverse'
  };
  return `flex-direction: ${flexValues[val as keyof typeof flexValues]} !important;`;
};

const flexWrapStyleGenerator = (val: string) => {
  const wrapValues = {
    'wrap': 'wrap',
    'nowrap': 'nowrap',
    'wrap-reverse': 'wrap-reverse'
  };
  return `flex-wrap: ${wrapValues[val as keyof typeof wrapValues]} !important;`;
};

const justifyContentStyleGenerator = (val: string) => {
  const justifyValues = {
    'start': 'flex-start',
    'end': 'flex-end',
    'center': 'center',
    'between': 'space-between',
    'around': 'space-around',
    'evenly': 'space-evenly'
  };
  return `justify-content: ${justifyValues[val as keyof typeof justifyValues]} !important;`;
};

const alignItemsStyleGenerator = (val: string) => {
  const alignValues = {
    'start': 'flex-start',
    'end': 'flex-end',
    'center': 'center',
    'baseline': 'baseline',
    'stretch': 'stretch'
  };
  return `align-items: ${alignValues[val as keyof typeof alignValues]} !important;`;
};

const alignContentStyleGenerator = (val: string) => {
  const alignValues = {
    'start': 'flex-start',
    'end': 'flex-end',
    'center': 'center',
    'between': 'space-between',
    'around': 'space-around',
    'stretch': 'stretch'
  };
  return `align-content: ${alignValues[val as keyof typeof alignValues]} !important;`;
};

const alignSelfStyleGenerator = (val: string) => {
  const alignValues = {
    'auto': 'auto',
    'start': 'flex-start',
    'end': 'flex-end',
    'center': 'center',
    'baseline': 'baseline',
    'stretch': 'stretch'
  };
  return `align-self: ${alignValues[val as keyof typeof alignValues]} !important;`;
};

const textAlignStyleGenerator = (val: string) => `text-align: ${val} !important;`;

const sizeStyleGenerator = (prop: 'width' | 'height', val: number | string) => {
  if (val === 'auto') return `${prop}: auto !important;`;

  // Only allow px, rem, %, vw, and vh units for strings
  if (typeof val === 'string') {
    if (val.includes('px') || val.includes('rem') || val.includes('%') || val.includes('vw') || val.includes('vh')) {
      return `${prop}: ${val} !important;`;
    }
    // If string doesn't contain valid units, ignore it
    console.warn(`Invalid unit for ${prop}: ${val}. Only px, rem, %, vw, and vh are allowed.`);
    return '';
  }

  // Numbers are converted to percentages
  return `${prop}: ${val}% !important;`;
};

const spacingStyleGenerator = (property: string, val: string) => {
  // Validate units - only allow px, rem, %, vw, vh, 0, and auto
  if (val !== '0' && val !== 'auto' && !val.includes('px') && !val.includes('rem') && !val.includes('%') && !val.includes('vw') && !val.includes('vh')) {
    console.warn(`Invalid unit for ${property}: ${val}. Only px, rem, %, vw, vh, 0, and auto are allowed.`);
    return '';
  }

  // Handle directional properties
  const propertyMap: Record<string, string[]> = {
    'm': ['margin'],
    'mt': ['margin-top'],
    'mr': ['margin-right'],
    'mb': ['margin-bottom'],
    'ml': ['margin-left'],
    'mx': ['margin-left', 'margin-right'],
    'my': ['margin-top', 'margin-bottom'],
    'p': ['padding'],
    'pt': ['padding-top'],
    'pr': ['padding-right'],
    'pb': ['padding-bottom'],
    'pl': ['padding-left'],
    'px': ['padding-left', 'padding-right'],
    'py': ['padding-top', 'padding-bottom']
  };

  const properties = propertyMap[property] || [property];
  return properties.map(prop => `${prop}: ${val} !important;`).join(' ');
};

const borderStyleGenerator = (val: boolean | string) => {
  if (val === true) return `border: ${defaultBorder}`;
  if (val === '0') return 'border: 0 !important;';
  if (typeof val === 'string' && val.includes('-0')) {
    return `border-${val.replace('-0', '')}: 0 !important;`;
  }
  if (typeof val === 'string' && val !== '0') {
    // Check if it's a predefined side (top, right, bottom, left)
    const sides = ['top', 'right', 'bottom', 'left'];
    if (sides.includes(val)) {
      return `border-${val}: ${defaultBorder}`;
    }
    // Check if it contains CSS border properties - only allow px and rem for border widths
    if (val.includes('px') || val.includes('rem') || val.includes('solid') || val.includes('dashed') || val.includes('dotted') || val.includes('#') || val.includes('rgb') || val.includes('hsl')) {
      return `border: ${val} !important;`;
    }
    // Default to side border
    return `border-${val}: ${defaultBorder}`;
  }
  return '';
};

const borderSideStyleGenerator = (side: 'top' | 'right' | 'bottom' | 'left', val: boolean | string) => {
  if (val === true) return `border-${side}: ${defaultBorder}`;
  if (val === '0') return `border-${side}: 0 !important;`;
  if (typeof val === 'string' && val !== '0') {
    // Check if it contains CSS border properties - only allow px and rem for border widths
    if (val.includes('px') || val.includes('rem') || val.includes('solid') || val.includes('dashed') || val.includes('dotted') || val.includes('#') || val.includes('rgb') || val.includes('hsl')) {
      return `border-${side}: ${val} !important;`;
    }
  }
  return '';
};

const overflowStyleGenerator = (prop: 'overflow' | 'overflow-x' | 'overflow-y', val: string) => {
  return `${prop}: ${val} !important;`;
};

// Generate utility styles for a component
const generateUtilityStyles = (props: UtilityProps) => {
  const styles = [
    generateResponsiveStyles(props.d, displayStyleGenerator),
    generateResponsiveStyles(props.flexDirection, flexDirectionStyleGenerator),
    generateResponsiveStyles(props.flexWrap, flexWrapStyleGenerator),
    generateResponsiveStyles(props.justifyContent, justifyContentStyleGenerator),
    generateResponsiveStyles(props.alignItems, alignItemsStyleGenerator),
    generateResponsiveStyles(props.alignContent, alignContentStyleGenerator),
    generateResponsiveStyles(props.alignSelf, alignSelfStyleGenerator),
    generateResponsiveStyles(props.flexGrow, (val) => `flex-grow: ${val} !important;`),
    generateResponsiveStyles(props.flexShrink, (val) => `flex-shrink: ${val} !important;`),
    generateResponsiveStyles(props.flexFill, (val) => val ? 'flex: 1 1 auto !important;' : ''),
    generateResponsiveStyles(props.textAlign, textAlignStyleGenerator),
    generateResponsiveStyles(props.w, (val) => sizeStyleGenerator('width', val)),
    generateResponsiveStyles(props.h, (val) => sizeStyleGenerator('height', val)),
    generateResponsiveStyles(props.m, (val) => spacingStyleGenerator('m', val)),
    generateResponsiveStyles(props.mt, (val) => spacingStyleGenerator('mt', val)),
    generateResponsiveStyles(props.mr, (val) => spacingStyleGenerator('mr', val)),
    generateResponsiveStyles(props.mb, (val) => spacingStyleGenerator('mb', val)),
    generateResponsiveStyles(props.ml, (val) => spacingStyleGenerator('ml', val)),
    generateResponsiveStyles(props.mx, (val) => spacingStyleGenerator('mx', val)),
    generateResponsiveStyles(props.my, (val) => spacingStyleGenerator('my', val)),
    generateResponsiveStyles(props.p, (val) => spacingStyleGenerator('p', val)),
    generateResponsiveStyles(props.pt, (val) => spacingStyleGenerator('pt', val)),
    generateResponsiveStyles(props.pr, (val) => spacingStyleGenerator('pr', val)),
    generateResponsiveStyles(props.pb, (val) => spacingStyleGenerator('pb', val)),
    generateResponsiveStyles(props.pl, (val) => spacingStyleGenerator('pl', val)),
    generateResponsiveStyles(props.px, (val) => spacingStyleGenerator('px', val)),
    generateResponsiveStyles(props.py, (val) => spacingStyleGenerator('py', val)),
    generateResponsiveStyles(props.border, borderStyleGenerator),
    generateResponsiveStyles(props.borderTop, (val) => borderSideStyleGenerator('top', val)),
    generateResponsiveStyles(props.borderRight, (val) => borderSideStyleGenerator('right', val)),
    generateResponsiveStyles(props.borderBottom, (val) => borderSideStyleGenerator('bottom', val)),
    generateResponsiveStyles(props.borderLeft, (val) => borderSideStyleGenerator('left', val)),
    generateResponsiveStyles(props.overflow, (val) => overflowStyleGenerator('overflow', val)),
    generateResponsiveStyles(props.overflowX, (val) => overflowStyleGenerator('overflow-x', val)),
    generateResponsiveStyles(props.overflowY, (val) => overflowStyleGenerator('overflow-y', val))
  ].filter(Boolean).join('\n');

  return css`${styles}`;
};

// Core Grid Components
export const Container = styled.div.withConfig({
  shouldForwardProp,
}).attrs<ContainerProps & UtilityProps>(props => ({
  className: props.className || 'container'
})) <ContainerProps & UtilityProps>`
  width: 100%;
  padding-left: ${gutter};
  padding-right: ${gutter};
  margin-left: auto;
  margin-right: auto;
  
  ${props => generateContainerMaxWidths(props.fluid)}
  ${generateUtilityStyles}
`;

export const Row = styled.div.withConfig({
  shouldForwardProp,
}).attrs<RowProps & UtilityProps>(props => ({
  className: props.className || 'row'
})) <RowProps & UtilityProps>`
  display: flex;
  flex-wrap: wrap;
  margin-left: ${props => props.noGutters ? '0' : `-${gutter}`};
  margin-right: ${props => props.noGutters ? '0' : `-${gutter}`};
  
  ${props => props.noGutters && css`
    > [class*="col-"] {
      padding-left: 0;
      padding-right: 0;
    }
  `}
  ${generateUtilityStyles}
`;

export const Col = styled.div.withConfig({
  shouldForwardProp,
}).attrs<ColProps & UtilityProps>(props => {
  const classes = ['col'];

  Object.entries(breakpoints).forEach(([breakpoint]) => {
    const size = props[breakpoint as Breakpoint];
    if (size !== undefined) {
      if (breakpoint === 'xs') {
        classes.push(size === 'auto' ? 'col-auto' : `col-${size}`);
      } else {
        classes.push(size === 'auto' ? `col-${breakpoint}-auto` : `col-${breakpoint}-${size}`);
      }
    }
  });

  return {
    className: props.className || classes.join(' ')
  };
}) <ColProps & UtilityProps>`
  position: relative;
  width: 100%;
  padding-left: ${gutter};
  padding-right: ${gutter};
  flex-basis: 0;
  flex-grow: 1;
  max-width: 100%;
  
  ${props => generateResponsiveColumns(props)}
  
  ${props => {
    if (props.offset) {
      const offsetStyles = generateResponsiveStyles(props.offset, (size) => generateOffset(size as number));
      return css`${offsetStyles}`;
    }
    return '';
  }}
  
  ${props => {
    if (props.order) {
      const orderStyles = generateResponsiveStyles(props.order, (orderValue) => generateOrder(orderValue as number | 'first' | 'last'));
      return css`${orderStyles}`;
    }
    return '';
  }}
  
  ${generateUtilityStyles}
`;

// Specialized Containers
export const ContainerFluid = styled(Container).attrs({ fluid: true })``;
export const ContainerSm = styled(Container).attrs({ fluid: 'sm' })``;
export const ContainerMd = styled(Container).attrs({ fluid: 'md' })``;
export const ContainerLg = styled(Container).attrs({ fluid: 'lg' })``;
export const ContainerXl = styled(Container).attrs({ fluid: 'xl' })``;
export const ContainerXxl = styled(Container).attrs({ fluid: 'xxl' })``;



// Export utility functions (used by div.ts)
export { shouldForwardProp, generateUtilityStyles };

// Export gutter constant (for documentation/reference)
export const GUTTER = gutter; 