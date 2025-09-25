import React from 'react';

const Skills = ({ skills }) => (
  <section id="skills" className="section">
    <h2>Technical Skills</h2>
    <div className="skills-grid">
      {Object.keys(skills).map(category => (
        <div key={category} className="skills-category">
          <h3>{category}</h3>
          <ul className="skills-list">
            {skills[category].map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;