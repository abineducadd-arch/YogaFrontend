import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HelpCenter.css';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [faqOpen, setFaqOpen] = useState({});
  const [activeTab, setActiveTab] = useState('help');

  const toggleFaq = (id) => {
    setFaqOpen(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const faqs = [
    {
      id: 1,
      question: 'How do I access my lab results?',
      answer: 'Log in to your patient portal and navigate to the "Health Records" section. Lab results are typically available within 48-72 hours after your test. You will receive an email notification as soon as they are uploaded.'
    },
    {
      id: 2,
      question: 'Can I reschedule an appointment online?',
      answer: 'Yes, appointments can be rescheduled through the "Appointments" tab up to 24 hours before the scheduled time. For changes within 24 hours, please contact your clinic directly.'
    },
    {
      id: 3,
      question: 'Is my data shared with third parties?',
      answer: 'Clinical Sanctuary strictly adheres to HIPAA regulations. Your data is only shared with authorized medical professionals involved in your care. We never sell your health data.'
    },
    {
      id: 4,
      question: 'What happens if I miss a telehealth call?',
      answer: 'If you miss your slot, the doctor will leave a message in your portal. You can request a new time immediately through the "Telehealth" dashboard.'
    }
  ];

  const categories = [
    {
      title: 'Booking Appointments',
      description: 'Manage your schedule, book new visits, and learn about specialist referrals.',
      icon: 'calendar_month',
      color: 'primary',
      link: '#'
    },
    {
      title: 'Insurance & Billing',
      description: 'Understand your claims, update payment methods, and view coverage details.',
      icon: 'account_balance_wallet',
      color: 'tertiary',
      link: '#'
    },
    {
      title: 'Telehealth Guide',
      description: 'Setup your virtual visits, troubleshoot audio/video, and digital prescriptions.',
      icon: 'videocam',
      color: 'secondary',
      link: '#'
    },
    {
      title: 'Privacy & Security',
      description: 'How we protect your medical records and manage your digital identity safely.',
      icon: 'shield_lock',
      color: 'surface',
      link: '#'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic here
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="help-center">
      {/* Header Navigation */}
      <nav className="help-nav">
        <div className="help-nav-container">
          <Link to="/" className="help-logo">Clinical Sanctuary</Link>
          <div className="help-nav-links">
            <Link to="/messages" className={activeTab === 'messages' ? 'active' : ''}>Messages</Link>
            <Link to="/help" className={activeTab === 'help' ? 'active' : ''}>Help Center</Link>
            <Link to="/appointments" className={activeTab === 'appointments' ? 'active' : ''}>Appointments</Link>
          </div>
          <div className="help-nav-actions">
            <button className="icon-btn">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="icon-btn">
                <Link to={'/settings'}>
                <span className="material-symbols-outlined">settings</span>
                </Link>
              
            </button>
            <div className="profile-avatar">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaLiXWrSgt9RZPBFQmzkJYnzzRCfrJA9AE650s2zfk4JjMaRu2MXDfq4r3wsNJbumikYuFKGqEF8ih4dg9y8ASwo5fjDWwbVgiYPpMpFDhIwoIi1pRZcmpzMkMSEGynHzPmig1J3RAJIZn_beer-5LaDi_YwfCkCkRDEGCkn8DjKERMD2sSKgAL8R3EFCenPKE_uVl2pnQf9RQwWgjR7KMOPTwwUAKY6dABP9SSTweAwHfF2VxL1jClO04SbykOmAYkmhNKWWKmgAL"
                alt="Profile"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="help-hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <span className="hero-badge">Support Hub</span>
          <h1>How can we help you today?</h1>
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-wrapper">
              <span className="material-symbols-outlined">search</span>
              <input
                type="text"
                placeholder="Search for guides, billing info, or medical support..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>
        </div>
      </section>

      {/* Category Grid */}
      <section className="categories-section">
        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className={`category-card ${cat.color}`}>
              <div className="category-icon">
                <span className="material-symbols-outlined">{cat.icon}</span>
              </div>
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>
              <a href={cat.link} className="category-link">
                Browse articles
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <div className="faq-left">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions about your care journey and our platform capabilities.</p>
            <div className="emergency-card">
              <h4>Need immediate care?</h4>
              <p>If you are experiencing a medical emergency, please call 911 immediately.</p>
              <a href="#" className="emergency-link">Emergency Resources</a>
            </div>
          </div>
          <div className="faq-right">
            {faqs.map(faq => (
              <div key={faq.id} className="faq-item">
                <button
                  className={`faq-question ${faqOpen[faq.id] ? 'open' : ''}`}
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
                <div className={`faq-answer ${faqOpen[faq.id] ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-card">
          <div className="contact-content">
            <h2>Still need help? Contact Support</h2>
            <p>If you couldn't find what you were looking for, our dedicated care team is available 24/7 to assist with your medical and technical inquiries.</p>
            <div className="contact-buttons">
              <button className="btn-primary">
                <span className="material-symbols-outlined">confirmation_number</span>
                Open a Support Ticket
              </button>
              <button className="btn-secondary">
                <span className="material-symbols-outlined">chat_bubble</span>
                Live Chat
              </button>
            </div>
          </div>
          <div className="contact-image">
            <div className="image-wrapper">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvbl9wuEqibehxN5k-qhmj3I2vK0mYb_dLIJzcK3oYGFRX7QfO9rYA7yYNEu12YwBQcW6u3AnOh8WbEYm_PxJ5IY6mhiKzGfi_pNRUuJ9JqnwCos4jKEt8xhcmnQ5PwDu1RMfKW7o9fA3BzRAJc6cUNhKI7WMnTbJk1tRNXz353RJZRKQOgNL_-INgcVukwmb6BFVQ_SnKGSQylPPExoF__oARcYwkOsNwDURpnwV7YlG7nqZea0NqaEHgvuyv1e0xNV8nndMPVcS5"
                alt="Support representative"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        <Link to="/" className="mobile-nav-item">
          <span className="material-symbols-outlined">home</span>
          <span>Home</span>
        </Link>
        <Link to="/messages" className="mobile-nav-item">
          <span className="material-symbols-outlined">mail</span>
          <span>Chat</span>
        </Link>
        <Link to="/help" className="mobile-nav-item active">
          <span className="material-symbols-outlined">help_center</span>
          <span>Help</span>
        </Link>
        <Link to="/profile" className="mobile-nav-item">
          <span className="material-symbols-outlined">person</span>
          <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default HelpCenter;