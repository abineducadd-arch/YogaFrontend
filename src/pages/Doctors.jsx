import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Layout/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import './Doctors.css';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    specialty: '',
    location: '',
  });
  const [specialties, setSpecialties] = useState([]);

  // Fetch specialties
  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const response = await api.get('/specializations/');
        console.log(response.data)
        setSpecialties(response.data.results || response.data);
      } catch (err) {
        console.error('Failed to fetch specialties', err);
      }
    };
    fetchSpecialties();
  }, []);

  // Fetch doctors when filters change
  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.specialty) params.append('specialty', filters.specialty);
        if (filters.location) params.append('location', filters.location);
        const response = await api.get(`/doctors/?${params.toString()}`);
        console.log('Doctors API response:', response.data); // Debug
        setDoctors(response.data.results || response.data);
      } catch (err) {
        console.error('Failed to fetch doctors', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    setFilters({ ...filters });
  };

  return (
    <div className="doctors-layout">
      <Sidebar />
      <div className="doctors-main">
        <Navbar />
        <main className="doctors-content">
          <section className="hero-section">
            <h1 className="hero-title">Experience World-Class Care</h1>
            <p className="hero-subtitle">
              Connect with our network of elite medical professionals. Precision diagnostics meet human-centered healing.
            </p>
          </section>

          <section className="filter-bar">
            <div className="filter-group">
              <label className="filter-label">Specialty</label>
              <div className="filter-input">
                <span className="material-symbols-outlined">medical_services</span>
                <select name="specialty" value={filters.specialty} onChange={handleFilterChange}>
                  <option value="">All Specialties</option>
                  {specialties.map(spec => (
                    <option key={spec.id} value={spec.name}>{spec.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="filter-group">
              <label className="filter-label">Location</label>
              <div className="filter-input">
                <span className="material-symbols-outlined">location_on</span>
                <input
                  type="text"
                  name="location"
                  placeholder="City or Zip Code"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </div>
            </div>
            <button className="apply-btn" onClick={handleApplyFilters}>
              <span className="material-symbols-outlined">filter_list</span>
              Apply Filters
            </button>
          </section>

          {loading ? (
            <div className="loading-spinner">Loading doctors...</div>
          ) : doctors.length === 0 ? (
            <div className="empty-state">No doctors found matching your criteria.</div>
          ) : (
            <div className="doctors-grid">
              {doctors.map(doctor => (
                <div key={doctor.id} className="doctor-card">
                  <div className="doctor-image">
                    <img
                      src={doctor.profile_picture || '/default-doctor.png'}
                      alt={doctor.name}
                    />
                    <div className="rating-badge">
                      <span className="material-symbols-outlined">star</span>
                      <span>{doctor.rating || '4.9'} ({doctor.total_reviews || 120} reviews)</span>
                    </div>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-header">
                      <div>
                        <span className="specialty-tag">{doctor.specialization_name || 'Specialist'}</span>
                        <h3>{doctor.name}</h3>
                      </div>
                    </div>
                    <p className="doctor-specialty">
                      <span className="material-symbols-outlined">ecg</span>
                      {doctor.specialization_name}
                    </p>
                    <div className="doctor-footer">
                      <div className="next-slot">
                        <span className="material-symbols-outlined">schedule</span>
                        <span>Next: {doctor.next_available || 'Today, 2:00 PM'}</span>
                      </div>
                      <Link to={`/doctors/${doctor.id}`} className="book-btn">
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <footer className="doctors-footer">
            <div className="footer-brand">
              <h4>Clinical Sanctuary</h4>
              <p>© 2024 Clinical Sanctuary. All rights reserved. Trusted clinical excellence since 1998.</p>
            </div>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Support</a>
              <a href="#">Accessibility</a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Doctors;