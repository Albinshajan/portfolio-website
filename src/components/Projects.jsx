import { ExternalLink, Code } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    title: "Hypothesis-Hatch",
    description: "An advanced data science application for automated hypothesis generation and statistical testing.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["Python", "Streamlit", "Data Science", "LLM"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    title: "Cardio-Risk Explorer",
    description: "Predictive healthcare dashboard utilizing machine learning to assess cardiovascular risks.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    tags: ["Machine Learning", "React", "Groq", "Analytics"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    title: "Strategic Alliance Manager App",
    description: "A mobile application designed to streamline and track strategic partnerships in the tech sector.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    tags: ["React Native", "Firebase", "Business Analytics"],
    githubUrl: "#",
    liveUrl: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.githubUrl} className="project-link">
                    <Code size={20} /> Code
                  </a>
                  <a href={project.liveUrl} className="project-link">
                    <ExternalLink size={20} /> Live Preview
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
