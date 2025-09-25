import { createGlobalStyle, css } from 'styled-components';
import type { CustomTheme } from './theme/theme.types';

// Control which fonts to load - set to true only for fonts that exist in your assets folder
const existingFonts = {
  fontBlack: false,      // make it false if doesn't exist
  fontBold: true,        // OpenSans-Bold.ttf exists
  fontExtraBold: true,   // OpenSans-ExtraBold.ttf exists
  fontExtraLight: false, // make it false if doesn't exist
  fontLight: true,       // OpenSans-Light.ttf exists
  fontMedium: true,      // OpenSans-Medium.ttf exists
  fontRegular: true,     // OpenSans-Regular.ttf exists
  fontSemiBold: true,    // OpenSans-SemiBold.ttf exists
  fontThin: false        // make it false if doesn't exist
};

const generateFontFaces = (theme: CustomTheme) => {
  return Object.entries(theme.fonts)
    .filter(([key]) => existingFonts[key as keyof typeof existingFonts])
    .map(([key, font]) => css`
      @font-face {
        font-family: '${font.family}';
        src: url(${font.src}) format('truetype');
        font-weight: ${key === 'fontBlack' ? 900 :
        key === 'fontBold' ? 700 :
          key === 'fontExtraBold' ? 800 :
            key === 'fontExtraLight' ? 200 :
              key === 'fontLight' ? 300 :
                key === 'fontMedium' ? 500 :
                  key === 'fontRegular' ? 400 :
                    key === 'fontSemiBold' ? 600 :
                      key === 'fontThin' ? 100 : 400
      };
        font-style: normal;
        font-display: swap;
      }
    `);
};

export const GlobalStyles = createGlobalStyle<{ theme: CustomTheme }>`
  ${({ theme }) => generateFontFaces(theme)}

  *,
  *::after,
  *::before {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }  

  body {
    font-family: ${({ theme }) => theme.fonts.fontRegular.family};
    background-color: ${({ theme }) => theme.colors.bodyBg};
    color: ${({ theme }) => theme.colors.bodyText};
    font-size: 1rem;    
    line-height: 1.5;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  button, a, i{
    display:inline-block;
  }
  
/*|||||||||||||||||||||||||||||||  STICKY FOOTER  ||||||||||||||||||||||||||||*/
  #root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    margin: 0;
  }
 
  .dvMain {
    flex: 1;
    display: flex; /* Enables centering for PageNotFound */
    flex-direction: column;
  }
 
  .dvFooter {
    flex-shrink: 0;
  } 
/*|||||||||||||||||||||||||||||||  STICKY FOOTER  ||||||||||||||||||||||||||||*/



/*||||||||||||||||||||||||||||||| VALIDATION ERROR ||||||||||||||||||||||||||||*/
.text-danger{
  font-size: 0.75rem !important;
  color: ${({ theme }) => theme.colors.error} !important;
}
/*||||||||||||||||||||||||||||||| VALIDATION ERROR ||||||||||||||||||||||||||||*/
`; 