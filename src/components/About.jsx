import { Brain, Cpu, Database } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="about-content">
          <div className="about-text glass-card">
            <p>
              I am an Aspiring Data Scientist and AI enthusiast currently pursuing an MSc in Data Science and Artificial Intelligence at Middlesex University Dubai.
            </p>
            <p>
              My foundation lies in Electronics and Computer Engineering, which is complemented by a robust background in app development, data analytics, visualization, as well as AI and full-stack web development.
            </p>
            <p>
              My experience in strategic alliance management within the technology services sector enhances my ability to bridge technical expertise with business acumen. I am eager to leverage my skills to drive innovative solutions and contribute to impactful data-driven projects.
            </p>
          </div>
          
          <div className="about-cards">
            <div className="glass-card feature-card">
              <Brain className="feature-icon" size={40} />
              <h3>AI & ML</h3>
              <p>Passionate about building intelligent systems and leveraging machine learning to solve complex problems.</p>
            </div>
            <div className="glass-card feature-card">
              <Database className="feature-icon" size={40} />
              <h3>Data Science</h3>
              <p>Expertise in extracting insights from data through advanced analytics and visualization techniques.</p>
            </div>
            <div className="glass-card feature-card">
              <Cpu className="feature-icon" size={40} />
              <h3>Full-Stack Dev</h3>
              <p>Building scalable, robust web and mobile applications with modern technologies.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
