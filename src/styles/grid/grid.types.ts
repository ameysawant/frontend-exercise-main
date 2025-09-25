// Configuration types
export const containerMaxWidths = {
    sm: '544px',
    md: '736px',
    lg: '960px',
    xl: '1168px',
    xxl: '1368px'
} as const;

export const breakpoints = {
    xs: '0px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
    xxl: '1400px'
} as const;

// Core types
export type Breakpoint = keyof typeof breakpoints;
export type ColumnSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'auto';
export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

// Base interfaces
export interface BaseProps {
    className?: string;
}

export interface ContainerProps extends BaseProps {
    fluid?: boolean | Breakpoint;
}

export interface RowProps extends BaseProps {
    noGutters?: boolean;
}

export interface ColProps extends BaseProps {
    xs?: ColumnSize;
    sm?: ColumnSize;
    md?: ColumnSize;
    lg?: ColumnSize;
    xl?: ColumnSize;
    xxl?: ColumnSize;
    order?: ResponsiveValue<number | 'first' | 'last'>;
    offset?: ResponsiveValue<number>;
}

// Utility props interfaces
export interface DisplayProps {
    d?: ResponsiveValue<'none' | 'block' | 'inline' | 'inline-block' | 'flex'>;
}

export interface FlexProps {
    flexDirection?: ResponsiveValue<'row' | 'column' | 'row-reverse' | 'column-reverse'>;
    flexWrap?: ResponsiveValue<'wrap' | 'nowrap' | 'wrap-reverse'>;
    justifyContent?: ResponsiveValue<'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'>;
    alignItems?: ResponsiveValue<'start' | 'end' | 'center' | 'baseline' | 'stretch'>;
    alignContent?: ResponsiveValue<'start' | 'end' | 'center' | 'between' | 'around' | 'stretch'>;
    alignSelf?: ResponsiveValue<'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch'>;
    flexGrow?: ResponsiveValue<0 | 1>;
    flexShrink?: ResponsiveValue<0 | 1>;
    flexFill?: ResponsiveValue<boolean>;
}

export interface TextProps {
    textAlign?: ResponsiveValue<'left' | 'right' | 'center' | 'justify'>;
}

// Valid CSS units for size and spacing
export type CSSUnit = `${number}px` | `${number}rem` | `${number}%` | `${number}vw` | `${number}vh`;

export interface SizeProps {
    w?: ResponsiveValue<25 | 50 | 75 | 100 | 'auto' | CSSUnit>;
    h?: ResponsiveValue<25 | 50 | 75 | 100 | 'auto' | CSSUnit>;
}

export interface SpacingProps {
    m?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    mt?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    mr?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    mb?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    ml?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    mx?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    my?: ResponsiveValue<CSSUnit | '0' | 'auto'>;
    p?: ResponsiveValue<CSSUnit | '0'>;
    pt?: ResponsiveValue<CSSUnit | '0'>;
    pr?: ResponsiveValue<CSSUnit | '0'>;
    pb?: ResponsiveValue<CSSUnit | '0'>;
    pl?: ResponsiveValue<CSSUnit | '0'>;
    px?: ResponsiveValue<CSSUnit | '0'>;
    py?: ResponsiveValue<CSSUnit | '0'>;
}

export interface BorderProps {
    border?: ResponsiveValue<boolean | 'top' | 'right' | 'bottom' | 'left' | '0' | 'top-0' | 'right-0' | 'bottom-0' | 'left-0' | string>;
    borderTop?: ResponsiveValue<boolean | '0' | string>;
    borderRight?: ResponsiveValue<boolean | '0' | string>;
    borderBottom?: ResponsiveValue<boolean | '0' | string>;
    borderLeft?: ResponsiveValue<boolean | '0' | string>;
}

export interface OverflowProps {
    overflow?: ResponsiveValue<'auto' | 'hidden' | 'visible' | 'scroll'>;
    overflowX?: ResponsiveValue<'auto' | 'hidden' | 'visible' | 'scroll'>;
    overflowY?: ResponsiveValue<'auto' | 'hidden' | 'visible' | 'scroll'>;
}

// All utility props combined
export interface UtilityProps extends DisplayProps, FlexProps, TextProps, SizeProps, SpacingProps, BorderProps, OverflowProps { }
