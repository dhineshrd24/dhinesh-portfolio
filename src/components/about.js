import React from 'react';

const About = ({ bio, education }) => (
  <section id="about" className="container">
    <h2>About Me</h2>
    <p>{bio}</p>
    <h3>Education</h3>
    <p>
      [cite_start]<strong>{education.degree}</strong> [cite: 6]<br />
      [cite_start]{education.institution} [cite: 4]<br />
      [cite_start]<em>Expected Graduation: {education.gradDate} [cite: 5] | [cite_start]GPA: {education.gpa} [cite: 7]</em>
    </p>
  </section>
);

export default About;