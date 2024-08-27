// src/components/HomePage.jsx
import React from 'react';
import styled from 'styled-components';
import { FaCode, FaMobileAlt, FaPaintBrush, FaTools } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

// Container for the entire page
const HomeContainer = styled.div`
  cursor: none;
`;

// Section for services
const ServicesSection = styled.section`
  padding: 50px 20px;
  background-color: rgba(0, 0, 0, 0.6); 
  color: #F5F5F5;
  text-align: center;
`;

// Title for the section
const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #D4AF37;
`;

// Container for service cards
const ServiceCardsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`;

// Individual service card
const ServiceCard = styled.div`
  background: rgba(0,0,0,0); 
  border: 2px solid #D4AF37;
  border-radius: 8px;
  padding: 20px;
  width: 300px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
  transition: transform 0.5s ease, opacity 0.8s ease;
  opacity: ${props => (props.inView ? 1 : 0)};
  transform: ${props => (props.inView ? 'translateY(0)' : 'translateY(30px)')};
  cursor: pointer;
  visibility: ${props => (props.inView ? 'visible' : 'hidden')}; /* Hide card initially */

  &:hover {
    transform: translateY(-10px);
    transition: transform 0.2s ease; /* Faster transition on hover */
  }

  h3 {
    margin-bottom: 10px;
    color: #D4AF37;
  }

  p {
    font-size: 1rem;
  }
`;

// Section for about us
const AboutSection = styled.section`
  padding: 50px 20px;
  background-color: rgba(0, 0, 0, 0.6); 
  color: #F5F5F5;
  text-align: center;
`;

// Title for about us section
const AboutTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #D4AF37;
`;

// Paragraph for about us section
const AboutParagraph = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

// Main component
const HomePage = () => {
  const { ref: servicesRef, inView: servicesInView } = useInView({ threshold: 0.1 });

  return (
    <HomeContainer>
      <ServicesSection id="services" ref={servicesRef}>
        <SectionTitle>Our Services</SectionTitle>
        <ServiceCardsContainer>
          <ServiceCard inView={servicesInView}>
            <FaCode size={48} color="#D4AF37" />
            <h3>Web Development</h3>
            <p>Crafting responsive and modern websites.</p>
          </ServiceCard>
          <ServiceCard inView={servicesInView}>
            <FaMobileAlt size={48} color="#D4AF37" />
            <h3>Mobile Apps</h3>
            <p>Building user-friendly mobile applications.</p>
          </ServiceCard>
          <ServiceCard inView={servicesInView}>
            <FaTools size={48} color="#D4AF37" />
            <h3>Maintenance</h3>
            <p>Reliable support to keep your systems running smoothly.</p>
          </ServiceCard>
          <ServiceCard inView={servicesInView}>
            <FaPaintBrush size={48} color="#D4AF37" />
            <h3>UI/UX Design</h3>
            <p>Designing intuitive and beautiful user interfaces.</p>
          </ServiceCard>
        </ServiceCardsContainer>
      </ServicesSection>

      <AboutSection id="about">
        <AboutTitle>About Us</AboutTitle>
        <AboutParagraph>
          At Semicolon;, we believe in the power of code to transform ideas into reality. 
          As a cutting-edge software agency, our mission is to provide innovative and 
          customized technology solutions to meet the unique needs of our clients. 
          With a team of dedicated experts, we specialize in delivering high-quality 
          software that drives success and efficiency for businesses of all sizes. 
          Our commitment to excellence and customer satisfaction is at the core of everything we do.
        </AboutParagraph>
        <AboutParagraph>
          From web and mobile app development to complex software solutions, we leverage 
          the latest technologies and industry best practices to ensure your project 
          exceeds expectations. At Semicolon;, we don’t just write code; we create 
          solutions that empower businesses to achieve their goals.
        </AboutParagraph>
      </AboutSection>
    </HomeContainer>
  );
};

export default HomePage;
