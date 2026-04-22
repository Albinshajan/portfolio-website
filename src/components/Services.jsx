import { BarChart3, Code2, Lightbulb } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    title: "Data Analytics & Insights",
    description: "Transforming raw data into actionable business intelligence through advanced analytics and compelling visualizations.",
    icon: <BarChart3 size={48} className="service-icon" />
  },
  {
    title: "AI & Machine Learning Solutions",
    description: "Developing intelligent systems and predictive models to automate processes and drive innovation.",
    icon: <Lightbulb size={48} className="service-icon" />
  },
  {
    title: "Full-Stack Web Development",
    description: "Building scalable, performant, and visually stunning web applications tailored to your business needs.",
    icon: <Code2 size={48} className="service-icon" />
  }
];

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="section-title">
          My <span className="gradient-text">Services</span>
        </h2>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
