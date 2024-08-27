import React from 'react';
import styled from 'styled-components';
import { FaCode, FaMobileAlt, FaPaintBrush } from 'react-icons/fa';

// Container for the services section
const ServicesContainer = styled.section`
  padding: 60px 20px;
  background-color: rgba(0, 0, 0, 0.5); /* Ensure the background color is as intended */
  color: #F5F5F5;
  text-align: center;
  border-bottom: 2px solid #D4AF37;
  width: 100%; /* Full width of the viewport */
  box-sizing: border-box; /* Include padding and border in the element's total width and height */
`;

// Grid to layout service cards
const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto; 
  padding: 0 20px; 
`;

const ServiceCard = styled.div`
  background-color: rgba(0, 0, 0, 0.7); /* Slightly different gray for visibility */
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  transition: transform 0.3s ease, opacity 0.3s ease;
  opacity: 1; /* Ensure visibility */
  transform: translateY(0); /* Ensure it is visible */
  border: 2px solid #D4AF37; /* Add border to visualize card boundaries */
`;

const Services = () => {
  return (
    <ServicesContainer id="services">
      <h2>Our Services</h2>
      <ServiceGrid>
        <ServiceCard>
          <FaCode size={48} color="#D4AF37" />
          <h3>Web Development</h3>
          <p>Crafting responsive and modern websites.</p>
        </ServiceCard>
        <ServiceCard>
          <FaMobileAlt size={48} color="#D4AF37" />
          <h3>Mobile Apps</h3>
          <p>Building user-friendly mobile applications.</p>
        </ServiceCard>
        <ServiceCard>
          <FaPaintBrush size={48} color="#D4AF37" />
          <h3>UI/UX Design</h3>
          <p>Designing intuitive and beautiful user interfaces.</p>
        </ServiceCard>
      </ServiceGrid>
    </ServicesContainer>
  );
};

export default Services;
