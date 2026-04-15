import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Featured Project</h2>
      </div>

      <div className="project-grid">
        <div className="project-card">
          <div className="project-image-container">
            {/* Using a generated dummy container for the project mockup */}
            <div className="project-mockup">
              <div className="mockup-header">
                System Scan: Phishing Analysis
              </div>
              <div className="mockup-body">
                <span className="scanned">Analyzing email headers...</span>
                <span className="scanned">Extracting NLP features...</span>
                <span className="alert">⚠️ Phishing Probability: 94.2%</span>
                <span className="scanned">Flags: Urgent Tone, Spoofed Domain</span>
              </div>
            </div>
          </div>
          
          <div className="project-content">
            <div className="project-label">Machine Learning / NLP</div>
            <h3 className="project-title">Phishing Technique Identification</h3>
            <p className="project-description">
              A comprehensive analytical tool designed to parse, analyze, and detect deceptive techniques within suspicious emails. Utilized Natural Language Processing (NLP) to extract semantic features and trained a classification model to identify common phishing patterns with high accuracy.
            </p>
            
            <div className="project-tech">
              <span>Python</span>
              <span>Scikit-Learn</span>
              <span>NLTK</span>
              <span>Pandas</span>
            </div>
            
            <div className="project-links">
              <a href="#" className="disabled-link" title="Source Code">
                <FiGithub /> Source Code
              </a>
              <a href="#" className="disabled-link" title="Live Demo">
                <FiExternalLink /> Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
