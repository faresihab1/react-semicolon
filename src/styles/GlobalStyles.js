// src/styles/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  @keyframes twinkling {
    0% { opacity: 0.2; }
    50% { opacity: 1; }
    100% { opacity: 0.2; }
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    width: 100%;
    height: 100%;
  }

  body {
    background: #000; /* Black background for night sky */
    color: #FFF;
    font-family: Arial, sans-serif;
  }

  #root {
    width: 100%;
    height: 100%;
  }
`;

export default GlobalStyles;
//could this globalstyles.js be the problem