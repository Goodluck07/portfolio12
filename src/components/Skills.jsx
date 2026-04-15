import './Skills.css';

const Skills = () => {
  const codeSnippet = `class Graph {
  constructor() {
    this.adjacencyList = {};
  }
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  // Data Structures & Algos
}`;

  return (
    <section id="skills" className="skills-section">
      <div className="section-header">
        <h2 className="section-title">Technical Arsenal</h2>
        <p className="section-subtitle">A deep dive into algorithms, data structures, and the languages I use to bring them to life.</p>
      </div>

      <div className="skills-container">
        <div className="skills-content">
          <div className="skill-group">
            <h3>Core Competencies</h3>
            <ul className="skill-list">
              <li>Data Structures (Trees, Graphs, Hash Maps)</li>
              <li>Algorithm Design & Analysis</li>
              <li>Object-Oriented Programming</li>
              <li>Machine Learning Basics</li>
              <li>Natural Language Processing</li>
            </ul>
          </div>
          
          <div className="skill-group">
            <h3>Languages & Tools</h3>
            <div className="skill-tags">
              <span>Python</span>
              <span>Java</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Git</span>
            </div>
          </div>
        </div>
        
        <div className="skills-visual">
          <div className="code-card">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <pre className="code-body">
              <code>{codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
