import { FiMail } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Let's Connect</h2>
        <p className="contact-desc">
          I'm currently looking for new opportunities, internships, and exciting projects. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:hello@example.com" className="btn btn-primary contact-btn">
          <FiMail /> Say Hello
        </a>
      </div>
      
      <footer className="footer-bottom">
        <p>Built with React & Vanilla CSS.</p>
        <p>&copy; {new Date().getFullYear()} Computer Science Portfolio.</p>
      </footer>
    </section>
  );
};

export default Contact;
