import React from 'react';

const Experience = ({ certifications, hackathons }) => (
  <section id="experience" className="section">
    <h2>Certifications & Experience</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
      <div>
        <h3>Certifications</h3>
        <ul className="experience-list">
          {certifications.map((cert, index) => (
            <li key={index}>{cert}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Hackathons</h3>
        <ul className="experience-list">
          {hackathons.map((hackathon, index) => (
            <li key={index}>{hackathon}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Experience;