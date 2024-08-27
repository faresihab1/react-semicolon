import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
  padding: 50px 20px;
  background-color: #1A1A2E;
  color: #F5F5F5;
  text-align: center;
  border-bottom: 2px solid #D4AF37;
`;

const AboutTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #D4AF37;
`;

const AboutParagraph = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const AboutUs = () => {
  return (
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
  );
};

export default AboutUs;
