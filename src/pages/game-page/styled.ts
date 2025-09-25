import styled from "styled-components";

export const DIVGamePage = styled.div`

    .bg{
        background-color: #bbbcea;
        padding: 2rem;
        border-radius: 1rem;
    }

    /* Constrain the two Containers differently per board (cols) */
    .container:nth-of-type(1),
    .container:nth-of-type(2){
        width: 100%;
        margin-left: auto;
        margin-right: auto;
    }

    /* 2x2 -> cols=2 */
    &[data-cols="2"] .container:nth-of-type(1){ max-width: 480px; }
    &[data-cols="2"] .container:nth-of-type(2){ max-width: 480px; }

    /* 4x5 -> cols=4 */
    &[data-cols="4"] .container:nth-of-type(1){ max-width: 600px; }
    &[data-cols="4"] .container:nth-of-type(2){ max-width: 600px; }

    /* 6x6 -> cols=6 */
    &[data-cols="6"] .container:nth-of-type(1){ max-width: 720px; }
    &[data-cols="6"] .container:nth-of-type(2){ max-width: 720px; }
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