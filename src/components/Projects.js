import React from 'react';

const Projects = ({ projects }) => (
  <section id="projects" className="section">
    <h2>Featured Projects</h2>
    <div style={{ display: 'grid', gap: '20px' }}>
      {projects.map((project, index) => (
        <div className="project-card" key={index}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="project-technologies">
            {project.technologies.split(', ').map((tech, i) => (
              <li key={i}>{tech}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;