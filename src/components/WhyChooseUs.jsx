import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { gsap } from 'gsap';
import StarryBackground from './StarryBackground'; // Import the StarryBackground component

const SectionContainer = styled.section`
  padding: 100px 20px;
  color: white;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.5);
  cursor: none;
`;

const Title = styled.h2`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 50px;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const DescriptionContainer = styled.div`
  max-width: 900px;
  margin-bottom: 100px;
  text-align: center;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    margin-bottom: 60px;
  }

  @media (max-width: 480px) {
    margin-bottom: 80px;
  }
`;

const OrbitContainer = styled.div`
  position: relative;
  width: 350px;
  height: 350px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }

  @media (max-width: 480px) {
    width: 250px;
    height: 250px;
  }
`;

const GlowingCircle = styled.div`
  position: absolute;
  width: 50px;
  height: 50px;
  background-color: #D4AF37;
  border-radius: 50%;
  box-shadow: 0 0 25px 10px rgba(212, 175, 55, 0.7);
  z-index: 2; /* Ensure it's above the glow */

  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
  }

  @media (max-width: 480px) {
    width: 60px;
    height: 60px;
  }
`;

const Glow = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px; /* Adjust size to suit the glow effect */
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%);
  mix-blend-mode: screen;
  transform: translate(-50%, -50%);
  z-index: 1; /* Positioned below the glowing circle to create the glow effect */

  @media (max-width: 768px) {
    width: 180px;
    height: 180px;
  }

  @media (max-width: 480px) {
    width: 160px;
    height: 160px;
  }
`;

const PathCircle = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid white;
  border-radius: 50%;
  z-index: 0;
  pointer-events: none;
`;

const CardContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Card = styled.div`
  position: absolute;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 10px;
  width: 110px;
  text-align: center;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
 

  @media (max-width: 768px) {
    width: 90px;
    padding: 8px;
  }

  @media (max-width: 480px) {
    width: 75px;
    padding: 6px;
  }
`;

const CardIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 5px;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const CardTitle = styled.h3`
  font-size: 1rem;
  margin-bottom: 5px;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const CardDescription = styled.p`
  font-size: 0.7rem;

  @media (max-width: 768px) {
    font-size: 0.6rem;
  }

  @media (max-width: 480px) {
    font-size: 0.5rem;
  }
`;

const WhyChooseUsSection = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.to(".card-orbit", {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "linear",
    });

    gsap.to(cardRefs.current, {
      rotation: -360,
      duration: 20,
      repeat: -1,
      ease: "linear",
      stagger: 0.1,
    });
  }, []);

  const cards = [
    { id: 1, icon: '🌟', title: 'Quality', description: 'Exceptional detail in every project.', angle: 0 },
    { id: 2, icon: '🔒', title: 'Reliability', description: 'Dependable and trustworthy.', angle: 120 },
    { id: 3, icon: '🚀', title: 'Innovation', description: 'Cutting-edge solutions.', angle: 240 },
  ];

  return (
    <SectionContainer id="why-choose-us">
      <StarryBackground /> 
      <Title>Why Choose Us</Title>
      <DescriptionContainer>
        <p>
          Your victory is our mission. Why settle for ordinary when you can have the extraordinary?
        </p>
      </DescriptionContainer>

      <OrbitContainer>
        <Glow />
        <GlowingCircle />
        <PathCircle />
        <CardContainer className="card-orbit">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              ref={el => cardRefs.current[index] = el}
              style={{
                transform: `rotate(${card.angle}deg) translateX(${window.innerWidth > 1024 ? '160px' : '140px'}) rotate(-${card.angle}deg)`, 
              }}
            >
              <CardIcon>{card.icon}</CardIcon>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </Card>
          ))}
        </CardContainer>
      </OrbitContainer>
    </SectionContainer>
  );
};

export default WhyChooseUsSection;
