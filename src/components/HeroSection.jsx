import React, { useEffect } from 'react';
import styled from 'styled-components';
import StarryBackground from './StarryBackground';

const HeroContainer = styled.div`
  position: relative;
  overflow: hidden;
  cursor: none; /* Hide the default cursor */
`;

const FullscreenSection = styled.section`
  position: relative;
  min-height: 100vh; /* Ensure full viewport height */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #D4AF37;
  background: transparent; /* Transparent to see the starry background */
  z-index: 1; /* Ensure this is above the background */
  padding: 0 10px; /* Add some padding for smaller screens */

  @media (max-width: 768px) {
    padding: 0 20px; /* Increase padding for smaller screens */
  }
`;

const WelcomeText = styled.div`
  max-width: 700px;
  padding: 0 20px;

  h1 {
    font-size: 5rem; /* Default font size */
    margin-bottom: 20px;

    @media (max-width: 768px) {
      font-size: 3rem; /* Reduce font size for smaller screens */
    }

    @media (max-width: 480px) {
      font-size: 2.5rem; /* Further reduce font size for very small screens */
    }
  }

  p {
    font-size: 2rem; /* Default font size */
    margin: 0 auto;

    @media (max-width: 768px) {
      font-size: 1.5rem; /* Reduce font size for smaller screens */
    }

    @media (max-width: 480px) {
      font-size: 1.2rem; /* Further reduce font size for very small screens */
    }
  }
`;

const StarryBackgroundWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0; 
`;

const CursorLight = styled.div`
  position: fixed;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%);
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: screen;
  transform: translate(-50%, -50%);
  z-index: 1000; /* Ensure it's above all other content */

  @media (max-width: 768px) {
    display: none; /* Hide the cursor light on smaller screens */
  }
`;

const HeroSection = () => {
  useEffect(() => {
    const cursorLight = document.getElementById('cursor-light');

    const handleMouseMove = (event) => {
      if (cursorLight) {
        cursorLight.style.top = `${event.clientY}px`;
        cursorLight.style.left = `${event.clientX}px`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <HeroContainer id="home">
      <StarryBackgroundWrapper>
        <StarryBackground />
      </StarryBackgroundWrapper>
      <FullscreenSection>
        <WelcomeText>
          <h1>Welcome to Semicolon;</h1>
          <p>Power in Every Line.</p>
        </WelcomeText>
      </FullscreenSection>
      <CursorLight id="cursor-light" />
    </HeroContainer>
  );
};

export default HeroSection;
