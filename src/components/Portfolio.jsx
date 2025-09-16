import React, { useState, useEffect } from 'react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const projects = [
    {
      id: 1,
      title: "Event Management Platform",
      description: "A full-stack event management website for organizing and managing events.",
      image: "https://rotracteventify.vercel.app/images/coursel/Thumbnail.jpeg",
      technologies: ["Node.js", "flask", "Firebase Auth","PostgreSQL"],
      github: "https://github.com/BirajBuddhacharya/eventify.git",
      live: "https://rotracteventify.vercel.app/"
    },
    {
      id: 2,
      title: "Weather Dashboard",
      description: "Real-time weather application with location-based forecasts",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop",
      technologies: ["React", "OpenWeather API", "CSS3", "JavaScript"],
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
      technologies: ["React", "Firebase", "Material-UI", "Redux"],
      github: "#",
      live: "#"
    }
  ];

  const skills = [
    { name: "React", level: 30, icon: "⚛️" },
    { name: "JavaScript", level: 50, icon: "🟨" },
    { name: "HTML", level: 80, icon: "🟧" },
    { name: "CSS", level: 75, icon: "🎨" },
    { name: "Python", level: 60, icon: "🐍" },
    { name: "Figma", level: 90, icon: "🎯" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Portfolio</div>
          
          {/* Desktop Menu */}
          <ul className="nav-menu">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
          
          {/* Mobile Menu */}
          <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="mobile-nav-link"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <img
            src="video.jpg"
            alt="Profile"
            className="profile-img"
          />
          <h1 className="hero-title">Samyam Chapagain</h1>
          <p className="hero-subtitle">Computer Science & AI Student | Passionate Frontend Developer</p>
          <p className="hero-description">
            Passionate about creating beautiful, functional, and user-centered digital experiences.
            Let's build something amazing together!
          </p>
          <div className="hero-buttons">
            <button
              onClick={() => scrollToSection('projects')}
              className="btn-primary"
            >
              View My Work
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section section-alt">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div>
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
                alt="About"
                className="about-img"
              />
            </div>
            <div>
              <h3 className="about-title">Hello! I'm Samyam Chapagain</h3>
              <p className="about-text">
                I’m a BSc (Hons) Computer Science with Artificial Intelligence student with a strong interest in building smart and engaging digital experiences. My skills span across frontend development with React, HTML, and CSS, and I enjoy bringing ideas to life through UI/UX design using tools like Canva and Figma. Alongside coding, I’ve explored a bit of Python, which helps me connect my passion for AI with practical problem-solving in tech.
              </p>
              <p className="about-text">
                Beyond academics and coding, I’m someone who believes in balance. I love playing basketball, which keeps me active, sharp, and a strong team player. Whether it’s on the court or in front of a screen, I value creativity, teamwork, and persistence—qualities I bring into every project I take on.
              </p>
              <div className="stats-grid">
                <div className="stat-card">
                  <h4 className="stat-title">Experience</h4>
                  <p className="stat-value">3+ Years</p>
                </div>
                <div className="stat-card">
                  <h4 className="stat-title">Projects</h4>
                  <p className="stat-value">50+ Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-header">
                  <div className="skill-icon">{skill.icon}</div>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>
                <div className="skill-bar-container">
                  <div
                    className="skill-bar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="skill-percentage">{skill.level}% Proficiency</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.github} className="project-link">
                      <span>💻</span>
                      Code
                    </a>
                    <a href={project.live} className="project-link">
                      <span>🔗</span>
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <div>
              <h3 className="contact-title">Let's Connect!</h3>
              <p className="contact-description">
                I'm always interested in new opportunities and interesting projects. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span className="contact-text">samyamchapagain@gmail.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📱</span>
                  <span className="contact-text">9762278111</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span className="contact-text">Basundhara, Kathmandu</span>
                </div>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">🐙</a>
                <a href="#" className="social-link">💼</a>
              </div>
            </div>
            <div className="contact-form">
              <div className="form-group">
                <div className="form-label">Name</div>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <div className="form-label">Email</div>
                <input
                  type="email"
                  className="form-input"
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <div className="form-label">Message</div>
                <textarea
                  className="form-textarea"
                  placeholder="Your message here..."
                  rows={4}
                ></textarea>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert('Message sent! (This is a demo)');
                }}
                className="form-submit"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            © 2025 Samyam Chapagain. Built with React and love. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;




