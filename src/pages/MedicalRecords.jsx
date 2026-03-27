import { useState, useEffect } from 'react';
import Sidebar from '../components/Layout/Sidebar';
import api from '../services/api';
import './MedicalRecords.css';

const MedicalRecords = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [records, setRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch records on mount
  useEffect(() => {
    fetchRecords();
    fetchPrescriptions();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await api.get('/medical-records/');
      setRecords(response.data.results || response.data);
    } catch (err) {
      console.error('Failed to fetch records', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const response = await api.get('/prescriptions/'); // adjust endpoint as needed
      setPrescriptions(response.data.results || response.data);
    } catch (err) {
      console.error('Failed to fetch prescriptions', err);
    }
  };

  const handleView = (record) => {
    // Open modal or navigate to detail
    window.open(record.file_url, '_blank');
  };

  const handleDownload = (record) => {
    if (record.file_url) {
      window.open(record.file_url, '_blank');
    }
  };

  const handleShare = (record) => {
    // Copy link to clipboard
    navigator.clipboard.writeText(record.file_url);
    alert('Link copied to clipboard');
  };

  const filteredRecords = activeFilter === 'All'
    ? records
    : records.filter(rec => rec.record_type === activeFilter.toLowerCase());

  const filterChips = [
    { label: 'All Records', value: 'All' },
    { label: 'Lab Results', value: 'lab' },
    { label: 'Prescriptions', value: 'prescription' },
    { label: 'Imaging', value: 'imaging' },
    { label: 'Vaccines', value: 'vaccination' },
  ];

  return (
    <div className="medical-records-layout">
      <Sidebar />
      <div className="medical-records-main">
        {/* Top Navigation Bar */}
        <header className="top-navbar">
          <div className="search-area">
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              placeholder="Search medical records, docs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="top-actions">
            <button className="icon-btn">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="icon-btn">
              <span className="material-symbols-outlined">help</span>
            </button>
            <div className="user-profile">
              <div className="user-info">
                <p className="user-name">Alex Johnson</p>
                <p className="user-id">Patient ID: #88219</p>
              </div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPlazkTyZ-BF9nFiJ18vZVIp6w2YQ-rA04y47B6GijZTqhPt3dEOHxoSmDdO_wy_tYOpN3dstn1ATUioE8rpEORTWyHmuhpc3v5OveO_v4CYSUmVMjCwBs2K-m-r-HhBdqbiYMJFKIixPkcH-yM8cg2_13Q5V-h4_6WoUoQoMGLXPwxhtOqBiBGHtuAxNaT7eoFskRuRjsaREw9zobZuOyaKiBEU_wdsv_-UoJF_u7PEgYAQza_rUreb406MqTgRMq3wwaVr2OsbGM"
                alt="Profile"
                className="profile-img"
              />
            </div>
          </div>
        </header>

        <main className="records-content">
          {/* Page Header */}
          <div className="page-header">
            <div>
              <h1>Medical Records</h1>
              <p>Manage and download your clinical documents and test results.</p>
            </div>
            <button className="upload-btn">
              <span className="material-symbols-outlined">upload</span>
              Upload New Document
            </button>
          </div>

          {/* Filter Chips */}
          <div className="filter-chips">
            {filterChips.map((chip) => (
              <button
                key={chip.value}
                className={`chip ${activeFilter === chip.value ? 'active' : ''}`}
                onClick={() => setActiveFilter(chip.value)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Records Grid */}
          <div className="records-grid">
            {loading ? (
              <div className="loading">Loading records...</div>
            ) : filteredRecords.length === 0 ? (
              <div className="empty-state">No records found.</div>
            ) : (
              filteredRecords.map((record) => (
                <div key={record.id} className="record-card">
                  <div className="card-header">
                    <div className={`card-icon ${record.record_type}`}>
                      <span className="material-symbols-outlined">
                        {record.record_type === 'lab' && 'science'}
                        {record.record_type === 'imaging' && 'image'}
                        {record.record_type === 'prescription' && 'medication'}
                        {record.record_type === 'vaccination' && 'vaccines'}
                        {!record.record_type && 'description'}
                      </span>
                    </div>
                    <span className="card-badge">{record.file_type || 'PDF'}</span>
                  </div>
                  <h3>{record.title}</h3>
                  <p>{record.doctor ? `Dr. ${record.doctor.name}` : 'Clinical Sanctuary'} • {new Date(record.date_issued).toLocaleDateString()}</p>
                  <div className="card-actions">
                    <button className="view-btn" onClick={() => handleView(record)}>
                      <span className="material-symbols-outlined">visibility</span> View
                    </button>
                    <button className="icon-btn-sm" onClick={() => handleDownload(record)}>
                      <span className="material-symbols-outlined">download</span>
                    </button>
                    <button className="icon-btn-sm" onClick={() => handleShare(record)}>
                      <span className="material-symbols-outlined">share</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Prescriptions Section */}
          <section className="prescriptions-section">
            <div className="section-header">
              <h2>Recent Prescriptions</h2>
              <button className="view-all">View All History</button>
            </div>
            <div className="table-wrapper">
              <table className="prescriptions-table">
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>Dosage</th>
                    <th>Prescribed By</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {prescriptions.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-table">No prescriptions found.</td>
                    </tr>
                  ) : (
                    prescriptions.map((rx) => (
                      <tr key={rx.id}>
                        <td>
                          <div className="medication-cell">
                            <span className="med-icon">
                              <span className="material-symbols-outlined">medication</span>
                            </span>
                            <span className="med-name">{rx.medication}</span>
                          </div>
                        </td>
                        <td>{rx.dosage}</td>
                        <td>{rx.doctor_name}</td>
                        <td>
                          <span className={`status-badge ${rx.status}`}>
                            {rx.status}
                          </span>
                        </td>
                        <td>
                          {rx.status === 'active' ? (
                            <button className="refill-btn">Refill</button>
                          ) : (
                            <button className="request-btn">Request New</button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Health Summary Box */}
          <div className="health-summary">
            <div className="summary-card primary">
              <div className="summary-content">
                <span className="badge">Proactive Care</span>
                <h3>Your Health Intelligence Summary</h3>
                <p>Based on your recent lab results, your cardiovascular markers show a 12% improvement over the last 6 months. Keep it up!</p>
                <button className="download-summary">
                  Download Full Summary
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
              <div className="summary-icon">
                <span className="material-symbols-outlined">monitoring</span>
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-icon">
                <span className="material-symbols-outlined">tips_and_updates</span>
              </div>
              <h4>Did you know?</h4>
              <p>You can now sync your smartwatch data directly to your Clinical Sanctuary records for a more comprehensive health view.</p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="records-footer">
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Accessibility</a>
          </div>
          <p className="copyright">© 2024 Clinical Sanctuary. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default MedicalRecords;