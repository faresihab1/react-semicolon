import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: rgba(0, 0, 0, 0);
  color: #F5F5F5;
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1000;

  @media (max-width: 768px) {
    padding: 10px 15px;
  }
`;

const Logo = styled.h1`
  font-size: 1.8rem;
  color: #D4AF37;
  margin-left: 10px;

  @media (max-width: 768px) {
    margin-left: 0;
    font-size: 1.5rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-right: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    margin-right: 0;
    width: 100%;
    align-items: center;
    display: ${({ open }) => (open ? 'flex' : 'none')}; /* Show/Hide based on toggle */
  }
`;

const NavLink = styled.a`
  color: ${({ active }) => (active ? '#D4AF37' : '#F5F5F5')};
  text-decoration: none;
  font-size: 1rem;
  position: relative;
  padding: 10px 0;

  &:hover {
    color: #D4AF37;
  }

  &::after {
    content: '';
    display: block;
    width: ${({ active }) => (active ? '100%' : '0')};
    height: 2px;
    background: #D4AF37;
    transition: width 0.3s;
    position: absolute;
    bottom: -5px;
    left: 0;
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const Burger = styled.div`
  display: none;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    top: 15px;
    right: 20px;
  }

  div {
    width: 25px;
    height: 3px;
    background-color: #F5F5F5;
    margin: 5px;
    transition: all 0.3s ease;
  }

  &.open div:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }

  &.open div:nth-child(2) {
    opacity: 0;
  }

  &.open div:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }
`;

const NavBar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach(section => {
        if (section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActiveSection(section.getAttribute('id'));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, sectionId) => {
    e.preventDefault();
    const targetSection = document.getElementById(sectionId);

    if (targetSection) {
      const offset = sectionId === 'why-choose-us' ? 20 : 70; // Special case for "Why Choose Us"
      window.scrollTo({
        top: targetSection.offsetTop - offset,
        behavior: 'smooth',
      });
    } else {
      console.error(`Section with id "${sectionId}" not found.`);
    }

    setMenuOpen(false); // Close menu on click
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <Nav>
      <Logo>SemiColon;</Logo>
      <Burger className={menuOpen ? 'open' : ''} onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </Burger>
      <NavLinks open={menuOpen}>
        <NavLink
          href="#home"
          active={activeSection === 'home'}
          onClick={(e) => handleClick(e, 'home')}
        >
          Home
        </NavLink>

        <NavLink
          href="#why-choose-us"
          active={activeSection === 'why-choose-us'}
          onClick={(e) => handleClick(e, 'why-choose-us')}
        >
          Why Choose Us
        </NavLink>

        <NavLink
          href="#services"
          active={activeSection === 'services'}
          onClick={(e) => handleClick(e, 'services')}
        >
          Our Services
        </NavLink>
        
        <NavLink
          href="#about"
          active={activeSection === 'about'}
          onClick={(e) => handleClick(e, 'about')}
        >
          About
        </NavLink>

        <NavLink
          href="#faq"
          active={activeSection === 'faq'}
          onClick={(e) => handleClick(e, 'faq')}
        >
          FAQ
        </NavLink>
      </NavLinks>
    </Nav>
  );
};

export default NavBar;
