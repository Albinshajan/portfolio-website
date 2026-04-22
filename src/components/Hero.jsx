import { ArrowRight, Code, Briefcase, Mail } from 'lucide-react';
import profilePic from '../assets/profile.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content animate-slide-in-left">
          <p className="hero-greeting animate-item delay-1">Hello, I'm</p>
          <h1 className="hero-title animate-item delay-2">
            Albin <span className="gradient-text">Shajan</span>
          </h1>
          <h2 className="hero-subtitle animate-item delay-3">
            Aspiring Data Scientist & AI Enthusiast
          </h2>
          <p className="hero-description animate-item delay-4">
            Bridging technical expertise with business acumen to drive innovative solutions. 
            Currently pursuing an MSc in Data Science and Artificial Intelligence at Middlesex University Dubai.
          </p>
          
          <div className="hero-actions animate-item delay-5">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} className="icon-right" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
          
          <div className="hero-socials animate-item delay-6">
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <Briefcase size={24} />
            </a>
            <a href="#" className="social-icon" aria-label="GitHub">
              <Code size={24} />
            </a>
            <a href="#contact" className="social-icon" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="hero-image-wrapper animate-pure-fade">
          <div className="hero-image-container">
            <img src={profilePic} alt="Albin Shajan" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
