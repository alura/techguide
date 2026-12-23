import { createGlobalStyle } from "styled-components";
import { colors, cssVariables, fonts } from "./tokens";

const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
    ${cssVariables("dark")}
  }
  // [NextJS Reset]
  html {
    display: flex;
    min-height: 100%;
    flex-direction: column;
    scroll-behavior: smooth;
  }
  body {
    color: ${colors.text};
    background-color: ${colors.background};
    font-family: ${fonts.text};
    display: flex;
    flex: 1;
    flex-direction: column;
  }
  #__next {
    width: 100%;
    overflow: hidden;
    /* "clip" keeps the sticky menu working; older browsers use "hidden" */
    overflow: clip;
    display: flex;
    flex: 1;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-content: flex-start;
    flex-shrink: 0;
  }
  // ============
  // [Utils]
  body.lock-scroll {
    overflow: hidden;
  }
  // ============
  // [Reset Styles]
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit;
  }
  button, input {
    font-family: inherit;
  }
  h1, h2, h3 {
    font-family: ${fonts.title};
    letter-spacing: -0.02em;
  }
  h1 {
    font-weight: 200;
  }
  h2 {
    font-weight: 300;
  }
  h3 {
    font-weight: 400;
  }
  ::selection {
    color: ${colors.onAction};
    background-color: ${colors.actionHover};
  }
  li::marker {
    color: ${colors.accent};
  }
  :focus-visible {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }
  [id] {
    scroll-margin-top: 80px;
  }
`;

export default GlobalStyle;
