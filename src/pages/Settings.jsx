import { useState } from 'react';
import Sidebar from '../components/Layout/Sidebar';
import Navbar from '../components/Navbar';
import './Settings.css';

const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: 'Dr. Sarah Jenkins',
    email: 's.jenkins@sanctuaryhealth.com',
    phone: '+1 (555) 234-8890',
    address: '700 Medical Plaza, Suite 402'
  });

  const [notifications, setNotifications] = useState({
    appointments: { email: true, sms: true, push: false },
    prescriptions: { email: true, sms: false, push: true },
    labResults: { email: true, sms: true, push: true }
  });

  const [appearance, setAppearance] = useState('light'); // light, dark, system
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleNotification = (category, channel) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [channel]: !prev[category][channel]
      }
    }));
  };

  const handleSave = () => {
    // API call to save settings
    console.log('Saving settings:', { formData, notifications, appearance, twoFactorEnabled });
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings-layout">
      <Sidebar />
      <div className="settings-main">
        <Navbar />
        <div className="settings-content">
          {/* Page Header */}
          <div className="settings-header">
            <nav className="breadcrumb">
              <span>Portal</span>
              <span className="material-symbols-outlined">chevron_right</span>
              <span className="active">Settings</span>
            </nav>
            <div className="header-actions">
              <h1>Settings</h1>
              <button className="save-btn" onClick={handleSave}>Save Changes</button>
            </div>
          </div>

          {/* Settings Grid */}
          <div className="settings-grid">
            {/* Left Column */}
            <div className="settings-left">
              {/* Profile Section */}
              <section className="settings-card profile-card">
                <div className="card-header">
                  <span className="material-symbols-outlined">person</span>
                  <h3>Profile Identity</h3>
                </div>
                <div className="profile-content">
                  <div className="avatar-section">
                    <div className="avatar-wrapper">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFwbmxTjdwkNj1pinoBdwYTOIQwAuguznAvz-06OQ-xwmcOrVd6kdlatwYRUNeSR3vLnauKxUs1YFufpfZmhy9IJhgFeuLisdN91coygW74pw8fNtjqRCnbB2e49DdB7I7-NmjYTHr-wfYaJSIjjgnp6QqILZhxbtpVnBLfHfXDEbsVQOl9bZhMGb8Ti78IYSd_AWZIB_uYCUSnWE9MWPtCl9kn_hrbojO_XAzZYQOXCxGN71SMXoVEcpSnzu7L2IaI3gTQveVI-VQ"
                        alt="Profile"
                        className="profile-img"
                      />
                      <button className="edit-avatar-btn">
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                    </div>
                    <p className="update-text">Update Photo</p>
                  </div>
                  <div className="profile-form">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Practice Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Notifications Section */}
              <section className="settings-card notifications-card">
                <div className="card-header">
                  <span className="material-symbols-outlined">notifications_active</span>
                  <h3>Communication Preferences</h3>
                </div>
                <div className="preferences-grid">
                  {Object.entries(notifications).map(([category, channels]) => (
                    <div key={category} className="preference-group">
                      <p className="category-title">{category.charAt(0).toUpperCase() + category.slice(1)}</p>
                      <div className="toggle-group">
                        {Object.entries(channels).map(([channel, enabled]) => (
                          <div key={channel} className="toggle-item">
                            <span className="toggle-label">
                              {channel.charAt(0).toUpperCase() + channel.slice(1)}
                            </span>
                            <div
                              className={`toggle-switch ${enabled ? 'active' : ''}`}
                              onClick={() => toggleNotification(category, channel)}
                            >
                              <div className="toggle-knob" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="settings-right">
              {/* Appearance Section */}
              <section className="settings-card appearance-card">
                <div className="card-header">
                  <span className="material-symbols-outlined">palette</span>
                  <h3>Appearance</h3>
                </div>
                <div className="theme-options">
                  <div
                    className={`theme-option ${appearance === 'light' ? 'active' : ''}`}
                    onClick={() => setAppearance('light')}
                  >
                    <span className="material-symbols-outlined">light_mode</span>
                    <span>Light Theme</span>
                    {appearance === 'light' && <div className="check-mark" />}
                  </div>
                  <div
                    className={`theme-option ${appearance === 'dark' ? 'active' : ''}`}
                    onClick={() => setAppearance('dark')}
                  >
                    <span className="material-symbols-outlined">dark_mode</span>
                    <span>Dark Theme</span>
                    {appearance === 'dark' && <div className="check-mark" />}
                  </div>
                  <div
                    className={`theme-option ${appearance === 'system' ? 'active' : ''}`}
                    onClick={() => setAppearance('system')}
                  >
                    <span className="material-symbols-outlined">settings_brightness</span>
                    <span>System Default</span>
                    {appearance === 'system' && <div className="check-mark" />}
                  </div>
                </div>
              </section>

              {/* Security Section */}
              <section className="security-card">
                <div className="card-header">
                  <span className="material-symbols-outlined">security</span>
                  <h3>Security Hub</h3>
                </div>
                <div className="security-options">
                  <button className="security-btn">
                    <span>Change Password</span>
                    <span className="material-symbols-outlined">arrow_forward_ios</span>
                  </button>
                  <div className="two-factor-option">
                    <div>
                      <p>Two-Factor Auth</p>
                      <span>High Protection</span>
                    </div>
                    <div
                      className={`toggle-switch ${twoFactorEnabled ? 'active' : ''}`}
                      onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    >
                      <div className="toggle-knob" />
                    </div>
                  </div>
                  <a href="#" className="signout-devices">
                    <span className="material-symbols-outlined">devices</span>
                    Sign out of all devices
                  </a>
                </div>
              </section>

              {/* Privacy Tip */}
              <div className="privacy-tip">
                <span className="material-symbols-outlined">shield_with_heart</span>
                <p>Privacy Assurance</p>
                <span>Your data is encrypted using AES-256 military-grade standards.</span>
              </div>
            </div>
          </div>

          {/* System Status Footer */}
          <div className="settings-footer">
            <div className="system-status">
              <div className="status-indicator healthy"></div>
              <span>System Status: Healthy</span>
              <span className="separator">|</span>
              <span>Last activity: 2 minutes ago from New York, US</span>
            </div>
            <p className="version">© 2024 Clinical Sanctuary v2.4.1</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;