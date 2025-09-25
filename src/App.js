import React from 'react';
import './App.css';

import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact'; // Import the new component
import Footer from './components/Footer';

// --- PERSONAL DATA (remains the same) ---
const portfolioData = {
  name: "Dhinesh R",
  // ... (the rest of your data is unchanged)
  title: "Aspiring Data Scientist & AI Engineer",
  bio: "A passionate and driven student pursuing a Bachelor of Technology in Data Science and AI. Keenly interested in leveraging machine learning to solve real-world problems, with hands-on experience in developing deep learning models.",
  education: {
    degree: "Bachelors of Technology in Data Science And Artificial Intelligence",
    institution: "Dr.M.G.R Educational And Research Institute, Chennai, IN",
    gradDate: "May 2026",
    gpa: "8.4"
  },
  projects: [
    {
      title: "NeuroEye | Brain Tumor Detection",
      description: "Developed a deep learning model achieving 95.68% accuracy in detecting brain tumors. Created a user-friendly web application that streamlined data input and provided clear results, leading to a 20% faster user onboarding process.",
      technologies: "scikit-learn, Pandas, Flask, React",
    },
    {
      title: "AI-Driven Traffic Management System",
      description: "A smart traffic system for emergency response coordination. Features live location tracking for ambulances and route congestion monitoring using YOLOv8n and OpenCV. Includes alerts to authorities via Discord webhooks.",
      technologies: "Flask, OpenCV, YOLOv8n, JavaScript, Discord API",
    }
  ],
  skills: {
    "Languages": ["Python", "JavaScript", "R", "SQL", "C/C++", "Java"],
    "ML & Data Frameworks": ["scikit-learn", "TensorFlow", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    "Tools & Platforms": ["Watsonx.ai", "Cognos BI", "MS Excel", "PowerPoint", "Git & GitHub"]
  },
  certifications: [
    "Python For Data Science by NPTEL",
    "Python Foundation by IBM career Education",
    "Cloud Application Developer by IBM career Education",
    "AWS Technical Skill (Data Science Using R)"
  ],
  hackathons: [
    "15th Place, Hackest 5.0, DTDL Association with AWS",
    "HackStack 2024 by SRM Institute",
    "Swift-a-thon 2024 by Sai Ram College",
    "Empowering Investors Hackathon 2023"
  ],
  contact: {
    email: "dhineshrd24@gmail.com",
    github: "https://github.com/dhineshrd24",
    linkedin: "https://linkedin.com/in/Dhinesh_R"
  }
};


function App() {
  return (
    <div className="App">
      <main>
        <Hero 
          name={portfolioData.name} 
          title={portfolioData.title} 
          bio={portfolioData.bio}
          contact={portfolioData.contact}
        />
        <Education education={portfolioData.education} />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Experience 
          certifications={portfolioData.certifications} 
          hackathons={portfolioData.hackathons} 
        />
        {/* --- ADD THE NEW COMPONENT HERE --- */}
        <Contact email={portfolioData.contact.email} />
      </main>
      <Footer name={portfolioData.name} />
    </div>
  );
}

export default App;