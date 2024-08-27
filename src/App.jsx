import React from 'react';
import GlobalStyles from './styles/GlobalStyles';
import HeroSection from './components/HeroSection';
import NavBar from './components/NavBar';
import HomePage from './components/HomePage';
import WhyChooseUsSection from './components/WhyChooseUs';
import StarryBackground from './components/StarryBackground'; // Import the StarryBackground component
import styled from 'styled-components';
import FAQSection from './components/FAQSection';
import Services from './components/Services';

// Wrapper to ensure the starry background is behind the content
const AppContainer = styled.div`
  position: relative;
  z-index: 1; /* Ensure the app content is above the background */
`;

const StarryBackgroundWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0; /* Ensure the background is behind the content */
  pointer-events: none; /* Prevent interactions with the background */
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <StarryBackgroundWrapper>
        <StarryBackground />
      </StarryBackgroundWrapper>
      <AppContainer>
        <NavBar />
        <HeroSection />
        <WhyChooseUsSection />
        <HomePage />
      </AppContainer>
      <FAQSection />
    </>
  );
}
export default App;
