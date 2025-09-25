import React from 'react';

const Education = ({ education }) => (
  <section id="education" className="section">
    <h2>Education</h2>
    <div className="education-item">
      <h3>{education.degree}</h3>
      <p>{education.institution}</p>
      <p><em>Expected: {education.gradDate} | GPA: {education.gpa}</em></p>
    </div>
  </section>
);

export default Education;