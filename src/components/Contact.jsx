import { Mail, MapPin, Phone, Send, Camera, Briefcase, Code } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">
          Get in <span className="gradient-text">Touch</span>
        </h2>
        
        <div className="contact-container">
          <div className="contact-info glass-card">
            <h3>Contact Information</h3>
            <p className="contact-subtitle">
              Ready to turn data into insights and ideas into reality? Let's connect!
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>albinncc@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>+971 556187867</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Dubai, United Arab Emirates</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <h4 className="socials-title">Follow Me</h4>
              <div className="social-links">
                <a href="https://www.instagram.com/_alby.ae/" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
                  <Camera size={20} />
                </a>
                <a href="https://linkedin.com/in/albin-shajan65" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                  <Briefcase size={20} />
                </a>
                <a href="https://github.com/Albinshajan" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                  <Code size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper glass-card">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="Project Inquiry" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message <Send size={18} className="icon-right" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
