import { Link } from 'react-router-dom';
import './PublicLayout.css';

const PublicLayout = ({ children }) => {
  return (
    <div className="public-layout">
      <header className="public-header">
        <div className="container">
          <div className="logo">Clinical Sanctuary</div>
          <nav className="nav-links">
            <Link to="/find-doctors">Find Doctors</Link>
            <Link to="/services">Services</Link>
            <Link to="/resources">Resources</Link>
          </nav>
        </div>
      </header>
      <main className="public-main">{children}</main>
      <footer className="public-footer">
        <div className="container">
          <div className="footer-content">
            <div className="logo">Clinical Sanctuary</div>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Support</a>
              <a href="#">Accessibility</a>
            </div>
            <p className="copyright">© 2024 Clinical Sanctuary. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;