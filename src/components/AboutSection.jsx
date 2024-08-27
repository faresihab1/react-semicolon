// src/components/AboutSection.jsx
import React from 'react';
import styled from 'styled-components';

const AboutContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100vw;
  padding: 50px;
  background-color: #121212;
  color: #F5F5F5;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #D4AF37;
`;

const Paragraph = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin-bottom: 20px;
  line-height: 1.6;
`;

const AboutSection = () => {
  return (
    <AboutContainer>
      <Title>About Semicolon;</Title>
      <Paragraph>
        At Semicolon;, we believe in the power of code to transform ideas into reality. 
        As a cutting-edge software agency, our mission is to provide innovative and 
        customized technology solutions to meet the unique needs of our clients. 
        With a team of dedicated experts, we specialize in delivering high-quality 
        software that drives success and efficiency for businesses of all sizes. 
        Our commitment to excellence and customer satisfaction is at the core of everything we do.
      </Paragraph>
      <Paragraph>
        From web and mobile app development to complex software solutions, we leverage 
        the latest technologies and industry best practices to ensure your project 
        exceeds expectations. At Semicolon;, we don’t just write code; we create 
        solutions that empower businesses to achieve their goals.
      </Paragraph>
    </AboutContainer>
  );
};

export default AboutSection;