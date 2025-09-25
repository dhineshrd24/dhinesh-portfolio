import React from 'react';
import emailIcon from '../assets/email.svg';
import githubIcon from '../assets/github.svg';
import linkedinIcon from '../assets/linkedin.svg';

const Hero = ({ name, title, bio, contact }) => (
  <section className="hero">
    <h1>{name}</h1>
    <h2>{title}</h2>
    <p>{bio}</p>
    <div className="hero-contact">
      <a href={`mailto:${contact.email}`}>
        <img src={emailIcon} alt="Email Icon" />
        <span>{contact.email}</span>
      </a>
      <a href={contact.github} target="_blank" rel="noopener noreferrer">
        <img src={githubIcon} alt="GitHub Icon" />
        <span>github.com/dhineshrd24</span>
      </a>
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
        <img src={linkedinIcon} alt="LinkedIn Icon" />
        <span>linkedin.com/in/Dhinesh_R</span>
      </a>
    </div>
    {/* --- BUTTONS WRAPPER --- */}
    <div className="hero-buttons">
      <a href="#projects" className="button">View My Projects</a>
      <a href="/resume/Dhinesh_Resume.pdf" className="button" target="_blank" rel="noopener noreferrer">
        Download Resume
      </a>
    </div>
  </section>
);

export default Hero;