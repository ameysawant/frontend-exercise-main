import styled from "styled-components";

export const DIVStartPage = styled.div`
    display: flex;
    flex: 1;
    justify-content: center;
    align-items: center;

    .main-title{
        font-family: ${({ theme }) => theme.fonts.fontBold.family};
    }

    .main-description{
        font-family: ${({ theme }) => theme.fonts.fontRegular.family};
    }
`;

export const ResponsiveStyles = styled.div`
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