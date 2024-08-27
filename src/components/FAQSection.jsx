import React, { useState } from 'react';
import styled from 'styled-components';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const FAQContainer = styled.section`
  padding: 60px 20px;
  background-color: rgba(0, 0, 0, 0.6);
  text-align: center;
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: none;
`;

const FAQTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #D4AF37
`;

const FAQItem = styled.div`
  margin-bottom: 20px;
  max-width: 800px;
  width: 100%;
  text-align: left;
  margin: 0 auto;
  padding: 0 10px;
`;

const FAQQuestion = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer; /* Ensure cursor is set to pointer */
  transition: color 0.3s ease; /* Add transition for better visual feedback */
  
  &:hover {
    color: #D4AF37; /* Change color on hover if desired */
  }
`;

const FAQAnswer = styled.p`
  font-size: 1rem;
  margin: 0;
  padding-top: 10px;
  display: ${({ isVisible }) => (isVisible ? 'block' : 'none')};
`;

const FAQIcon = styled.div`
  font-size: 1.5rem;
  margin-left: 10px;
  transition: transform 0.3s ease; /* Smooth transition for icon rotation */
  
  ${FAQQuestion}:hover & {
    color: #D4AF37; /* Icon color on hover */
  }
`;

const FAQSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    { question: "What types of software do you develop?", answer: "We specialize in custom software solutions including web applications, mobile apps, and enterprise software." },
    { question: "What is your development process like?", answer: "Our development process follows Agile methodologies, including stages like planning, design, development, testing, and deployment." },
    { question: "Do you offer software maintenance and support?", answer: "Yes, we provide ongoing maintenance and support to ensure your software remains up-to-date and functional." },
    { question: "How long does it take to develop a custom software solution?", answer: "The timeline varies based on the complexity and requirements of the project. We provide detailed timelines during the project planning phase." },
    { question: "What is your pricing model?", answer: "We offer various pricing models including fixed-price contracts and hourly rates, depending on the scope and nature of the project." },
    { question: "Can you help with software integration?", answer: "Yes, we have experience integrating software with existing systems and third-party applications to ensure seamless functionality." },
  ];

  const handleToggle = (index) => {
    setExpandedIndex(index === expandedIndex ? null : index);
  };

  return (
    <FAQContainer id="faq">
      <FAQTitle>Frequently Asked Questions</FAQTitle>
      {faqs.map((faq, index) => (
        <FAQItem key={index}>
          <FAQQuestion onClick={() => handleToggle(index)}>
            {faq.question}
            <FAQIcon>
              {expandedIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </FAQIcon>
          </FAQQuestion>
          <FAQAnswer isVisible={expandedIndex === index}>
            {faq.answer}
          </FAQAnswer>
        </FAQItem>
      ))}
    </FAQContainer>
  );
};

export default FAQSection;