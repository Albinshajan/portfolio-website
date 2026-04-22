import './Skills.css';

const skillCategories = [
  {
    title: "Data Science & AI",
    skills: ["Machine Learning", "Deep Learning", "Data Analytics", "Data Visualization", "Python", "SQL"]
  },
  {
    title: "Development",
    skills: ["Full-Stack Web Dev", "App Development", "React", "Node.js", "JavaScript", "HTML/CSS"]
  },
  {
    title: "Engineering & Strategy",
    skills: ["Electronics Eng.", "Computer Eng.", "Strategic Alliance Management", "Business Acumen", "Problem Solving"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">
          Skills & <span className="gradient-text">Expertise</span>
        </h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <span key={i} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
