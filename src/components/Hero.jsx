import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section id="about" className="hero-section">
      <div className="hero-content">
        <p className="hero-greeting animate-fade-up">Hi there, I'm</p>
        <h1 className="hero-title animate-fade-up delay-100">
          A Computer Science Student.
        </h1>
        <h2 className="hero-subtitle animate-fade-up delay-200">
          Specializing in Data Structures, Algorithms, and ML.
        </h2>
        <p className="hero-desc animate-fade-up delay-300">
          I'm passionate about writing elegant, performant code, solving complex architectural puzzles, and leveraging machine learning—particularly NLP—to build robust security solutions.
        </p>
        
        <div className="hero-cta animate-fade-up delay-300">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <div className="social-links">
            <a href="https://github.com/Goodluck07" target="_blank" rel="noreferrer" title="GitHub">
              <FiGithub />
            </a>
            <a href="https://www.linkedin.com/in/goodluck-badewole" target="_blank" rel="noreferrer" title="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative blurry glowing orb background for a premium feel */}
      <div className="hero-background-glow"></div>
    </section>
  );
};

export default Hero;
