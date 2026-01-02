import React from "react";
import jollibeeImg from "./assets/Jollibee.png";
import pizzaHubImg from "./assets/Pizza Hub.jpg";
import pureTrackImg from "./assets/PureTrack.png";

function Portfolio() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="portfolio-page">
      {/* Navigation Header */}
      <nav className="nav-header">
        <div className="nav-buttons">
          <button onClick={() => scrollToSection('about')} className="nav-btn">About</button>
          <button onClick={() => scrollToSection('projects')} className="nav-btn">Projects</button>
          <button onClick={() => scrollToSection('skills')} className="nav-btn">Skills</button>
          <button onClick={() => scrollToSection('contact')} className="nav-btn">Contact</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1 className="title">Hi, I'm Rolando T. LLanan</h1>
        <p className="subtitle">UI/UX Designer | Creator</p>
        <p className="intro">
          I design beautiful, functional web interfaces and love bringing ideas to life through thoughtful design.
          With a keen eye for aesthetics and a passion for creating seamless user experiences, I transform 
          concepts into engaging digital products. Every project is an opportunity to blend creativity 
          with user-centered design, ensuring users enjoy every interaction.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <img src="/profile.jpg" alt="Rolando T. LLanan" className="profile-image" style={{display: 'block', margin: '2rem auto'}} />
        <div className="about-content">
          <p>
            I'm a passionate UI/UX designer with experience in creating modern web interfaces.
            I enjoy solving design challenges and exploring new design trends.
            My goal is to create intuitive and impactful digital experiences.
            I believe that great design is not just about aesthetics—it's about understanding 
            user needs and creating solutions that are both beautiful and functional. With every 
            project, I strive to push the boundaries of what's possible while maintaining a 
            user-centered approach. Whether it's crafting pixel-perfect interfaces or designing 
            seamless user flows, I'm committed to delivering excellence in every detail.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <img src={jollibeeImg} alt="Jollibee Project" className="project-image" />
            <h3>Jollibee</h3>
            <p>A modern UI/UX design for a popular fast-food chain</p>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">UI/UX</span>
              <span className="tech-tag">Design</span>
            </div>
          </div>
          
          <div className="project-card">
            <img src={pizzaHubImg} alt="Pizza Hub Project" className="project-image" />
            <h3>Pizza Hub</h3>
            <p>Online pizza ordering platform with intuitive user experience</p>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">CSS3</span>
              <span className="tech-tag">UI Design</span>
            </div>
          </div>
          
          <div className="project-card">
            <img src={pureTrackImg} alt="PureTrack Project" className="project-image" />
            <h3>PureTrack</h3>
            <p>Clean and minimal tracking application interface</p>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Vite</span>
              <span className="tech-tag">UX Design</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Design Tools</h3>
            <ul>
              <li>Figma</li>
              <li>Canva</li>
              <li>InVision</li>
              <li>Miro</li>
            </ul>
          </div>
          
          <div className="skill-category">
            <h3>Design Skills</h3>
            <ul>
              <li>Wireframing & Prototyping</li>
              <li>User Research</li>
              <li>Design Systems</li>
              <li>Interaction Design</li>
            </ul>
          </div>
          
          <div className="skill-category">
            <h3>UI Implementation</h3>
            <ul>
              <li>HTML5 / CSS3</li>
              <li>Responsive Design</li>
              <li>Tailwind CSS</li>
              <li>React (Basic)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <h2>Education</h2>
        <div className="education-timeline">
          <div className="education-item">
            <div className="education-content">
              <h3>Saint Mary's University</h3>
              <p className="education-degree">Bachelor of Science in Information Technology</p>
            </div>
            <span className="education-year">2022 - Present</span>
          </div>
          
          <div className="education-item">
            <div className="education-content">
              <h3>Nueva Vizcaya General Comprehensive High School</h3>
              <p className="education-degree">Senior High School (HUMMS Strand)</p>
            </div>
            <span className="education-year">2020 - 2022</span>
          </div>
          
          <div className="education-item">
            <div className="education-content">
              <h3>PLT College Inc</h3>
              <p className="education-degree">Junior High School</p>
            </div>
            <span className="education-year">2016 - 2020</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <p>Have a project in mind or just want to chat? Feel free to reach out!</p>
        
        <div className="contact-methods">
          <div className="contact-method">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <a href="mailto:hed-rllananjr@smu.edu.ph">hed-rllananjr@smu.edu.ph</a>
          </div>
          
          <div className="contact-method">
            <div className="contact-icon">💻</div>
            <h3>GitHub</h3>
            <a href="https://github.com/zSachi" target="_blank" rel="noopener noreferrer">github.com/zSachi</a>
          </div>
          
          <div className="contact-method">
            <div className="contact-icon">💼</div>
            <h3>LinkedIn</h3>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">linkedin.com/in/rolando</a>
          </div>
        </div>

        <div className="contact-form-container">
          <h3>Send me a message</h3>
          <form className="contact-form" onSubmit={(e) => {
            e.preventDefault();
            alert('Form submitted! (This is a demo - add your form handler)');
          }}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your name" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="your@email.com" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" placeholder="Your message here..." required></textarea>
            </div>
            
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
