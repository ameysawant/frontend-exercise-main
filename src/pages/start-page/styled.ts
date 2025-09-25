import styled from "styled-components";

export const DIVStartPage = styled.div`
       display: flex;
    //flex: 1 1 0; // this means flex-grow: 1, flex-shrink: 1, flex-basis: 0px
    flex: 1; // this means flex-grow: 1, flex-shrink: 1, flex-basis: 0px
    // flex-grow: 1;
    // flex-shrink: 1;
    // flex-basis: 0px;
    justify-content: center;
    align-items: center;

    .main-title{
        font-family: ${({ theme }) => theme.fonts.fontBold.family};
    }

    .main-description{
        font-family: ${({ theme }) => theme.fonts.fontRegular.family};
    }
`;

export const ResponsiveImage = styled.div`
    @media (min-width: 576px) {
        
    }

    @media (min-width: 768px) {
        
    }
    
    @media (min-width: 992px) {
        
    }

    @media (min-width: 1200px) {
        
    }    
    
    @media (min-width: 1400px) {
        
    }
`;