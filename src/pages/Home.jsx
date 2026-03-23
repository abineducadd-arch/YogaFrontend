import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  // Optional: redirect authenticated users to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="home">
      {/* Header */}
      <header className="home-header">
        <nav className="home-nav container">
          <div className="logo">Clinical Sanctuary</div>
          <div className="nav-links">
            <Link to="/doctors" className="active">Find Doctors</Link>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/resources">Resources</Link>
          </div>
          <div className="auth-buttons">
            <Link to="/login" className="btn-signin">Sign In</Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-bg"></div>
          <div className="container hero-content">
            <div className="hero-text">
              <div className="trust-badge">
                <span className="material-symbols-outlined">verified</span>
                Trusted by 50k+ Patients Worldwide
              </div>
              <h1>
                Book Doctor <span className="text-primary">Appointments</span> Easily
              </h1>
              <p>
                Access world-class healthcare from the comfort of your home. Find the best specialists and book instant consultations without the wait.
              </p>
              <div className="search-box">
                <div className="search-field">
                  <span className="material-symbols-outlined">search</span>
                  <input type="text" placeholder="Specialty (e.g. Cardiologist)" />
                </div>
                <div className="search-field">
                  <span className="material-symbols-outlined">location_on</span>
                  <input type="text" placeholder="Location" />
                </div>
                <button className="search-btn">Search</button>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-wrapper">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjcWvD1pgOBhHPmyTS0ZX0FTxZfgGLXFcJV0QrwbvUQ1Xqcog5dliZEAKxvsyLyEgvo6mhPFEDOyrjTo5s38JOmtqbyPYmH_QFRlhT0FHAi3_C3hiW54p1EJVLq8y_tCyCfexT8KxzAr8iLsO3zaIfbwNZXdoxA5SMSQlxXdFm9tNWUITkJCdKLBYYS5VE4At7vuDtDIJxUdBOMoj5FRuwBivvZXz9u6Ex2__Y2xG4rmKM-p5ILs3CM_djdTjnH79BiM01-EzcC0L_"
                  alt="Professional Doctor"
                />
              </div>
              <div className="floating-card">
                <div className="card-icon">
                  <span className="material-symbols-outlined">calendar_month</span>
                </div>
                <div>
                  <p>Next Available</p>
                  <strong>Today, 4:30 PM</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="specialties">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-subtitle">Top Specialties</h2>
                <h3 className="section-title">Experience Excellence <br/>in Every Field</h3>
              </div>
              <button className="view-all">View All Specialties <span className="material-symbols-outlined">arrow_forward</span></button>
            </div>
            <div className="specialties-grid">
              <div className="specialty-card">
                <div className="card-icon bg-primary-fixed">
                  <span className="material-symbols-outlined">favorite</span>
                </div>
                <h4>Cardiologist</h4>
                <p>Specialized care for heart health, including diagnostics and prevention strategies.</p>
                <div className="card-footer">120+ Doctors <span className="material-symbols-outlined">chevron_right</span></div>
              </div>
              <div className="specialty-card">
                <div className="card-icon bg-secondary-container">
                  <span className="material-symbols-outlined">dentistry</span>
                </div>
                <h4>Dentist</h4>
                <p>Advanced oral care, from routine checkups to specialized cosmetic procedures.</p>
                <div className="card-footer">85+ Doctors <span className="material-symbols-outlined">chevron_right</span></div>
              </div>
              <div className="specialty-card">
                <div className="card-icon bg-tertiary-light">
                  <span className="material-symbols-outlined">dermatology</span>
                </div>
                <h4>Dermatologist</h4>
                <p>Expert treatment for skin, hair, and nails with the latest medical technology.</p>
                <div className="card-footer">94+ Doctors <span className="material-symbols-outlined">chevron_right</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-it-works">
          <div className="container">
            <div className="section-header text-center">
              <h2 className="section-subtitle">Our Process</h2>
              <h3 className="section-title">Simple Steps to Better Health</h3>
            </div>
            <div className="steps-grid">
              <div className="step">
                <div className="step-icon bg-primary-fixed">
                  <span className="material-symbols-outlined">person_search</span>
                  <div className="step-number">1</div>
                </div>
                <h4>Search Doctor</h4>
                <p>Browse our verified network of top-rated specialists by location and expertise.</p>
              </div>
              <div className="step">
                <div className="step-icon bg-secondary-container">
                  <span className="material-symbols-outlined">event_available</span>
                  <div className="step-number">2</div>
                </div>
                <h4>Book Appointment</h4>
                <p>Select a time slot that works for you and confirm your booking instantly.</p>
              </div>
              <div className="step">
                <div className="step-icon bg-tertiary-fixed">
                  <span className="material-symbols-outlined">medical_services</span>
                  <div className="step-number">3</div>
                </div>
                <h4>Get Consultation</h4>
                <p>Visit the clinic or consult online via high-quality video for expert medical care.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials">
          <div className="container">
            <div className="testimonials-grid">
              <div className="testimonials-text">
                <h2 className="section-subtitle light">Patient Stories</h2>
                <h3 className="section-title light">What our patients are saying</h3>
                <div className="avatars">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLcvIz9K34VGcUnLmRX3QXYn-73Yvu-L33Y_bpJHyqzw6BjQjwYNTZKgOoRIEdgqEui3u-90wKk0lGEHgpSOqRwQ_PYN8JK7rj-aN6IqFtmBTJxgpxYjiiY_c2hWsQaANFln656Uhyrw65dr5uYbaoA4sq_RMopFWHLGebzNWCNIoJ5Q8y6zFFLEJzq13hEQhqbcZPJfQkfFTE4mQMnbPTZrK7Eh5fLQoaRZLuvA0S91rxfa3UsKTrzJMzujx7uDY8FD_UiNGRWeow" alt="Patient" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm819Iwqub99P3RVb0hpdMX6ryxvjzcBszQ6xTWIVsn1UR9MRWCIAwCOfjgnsekjwooA_5cKAOyNCMjQEMYr6z4VNmljSJJDc-9mRbflJ6hi6x9ml-st7XgLwc_LJsdQk3sljCnayjo6GZEIlyXCKlk2czGFhW3-Fwm9O-E2yKt5KnNSxjYjvocTAYyJby5GrkUIwbKatmiC_ik-OBYIjCxnBONN9S-tCV3ouzFjewzuC6IRcgMxi0lygpvVb5Rjh_3DhSMCMa0Hwa" alt="Patient" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDnk1ORkfnP6kJzwEDhVpTSGnQosHh66T3mROxAJhZd4NDbp9uHF-jloh82ckH5YGYttue3Cfzyhh-CRyEX_MEJTszSb9ADVlF9Fbmfbotf7DBc_bBCkgmwSo9Sab0BgyRhsrV3hSdT6Z1Rbqgc_wJQggh5Oi4pDg-WflKusWqpBO3oPYEMluhBtWOpemFlEMwLTnaIweC4BZmd6DHVhRxnnEA4jPUKIgohoQa9kUJfV12ipz670BC7rKcKTMC6NHui5Obb1rz5Hmn" alt="Patient" />
                </div>
                <p className="stats">Joined by 12,000+ happy patients</p>
              </div>
              <div className="testimonials-cards">
                <div className="testimonial-card">
                  <div className="stars">
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                  </div>
                  <p>"The easiest booking experience I've ever had. Finding a cardiologist in my area took minutes."</p>
                  <div className="patient-info">
                    <div className="avatar-placeholder bg-primary-fixed"></div>
                    <div>
                      <strong>Sarah Mitchell</strong>
                      <span>Verified Patient</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card transparent">
                  <p>"Highly professional doctors and great follow-up care. Clinical Sanctuary is my go-to for all family health needs."</p>
                  <div className="patient-info">
                    <div className="avatar-placeholder bg-secondary-fixed"></div>
                    <div>
                      <strong>James Wilson</strong>
                      <span>Verified Patient</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      
    </div>
  );
};

export default Home;