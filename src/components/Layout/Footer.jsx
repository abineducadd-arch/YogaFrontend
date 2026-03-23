import React from 'react'

const Footer = () => {
  return (
    <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">Clinical Sanctuary</div>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Support</a>
              <a href="#">Accessibility</a>
            </div>
            <div className="social-icons">
              <div className="icon"><span className="material-symbols-outlined">share</span></div>
              <div className="icon"><span className="material-symbols-outlined">public</span></div>
            </div>
            <p className="copyright">© 2024 Clinical Sanctuary. All rights reserved.</p>
          </div>
        </div>
      </footer>
  )
}

export default Footer