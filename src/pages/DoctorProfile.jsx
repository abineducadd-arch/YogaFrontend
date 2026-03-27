import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Layout/Sidebar';
import Navbar from '../components/Navbar';
import BookingCalendar from '../components/BookingCalendar';
import api from '../services/api';
import './DoctorProfile.css';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await api.get(`/doctors/${id}/`);
        setDoctor(response.data);
      } catch (err) {
        setError('Failed to load doctor profile.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleBack = () => {
    navigate('/doctors');
  };

  const handleBookingSuccess = () => {
    alert('Appointment booked successfully!');
    // Optionally refresh or redirect
  };

  if (loading) {
    return (
      <div className="doctor-profile-layout">
        <Sidebar />
        <div className="doctor-profile-main">
          <Navbar />
          <div className="loading-container">Loading doctor profile...</div>
        </div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="doctor-profile-layout">
        <Sidebar />
        <div className="doctor-profile-main">
          <Navbar />
          <div className="error-container">{error || 'Doctor not found.'}</div>
        </div>
      </div>
    );
  }

  // Calculate experience string from years (assuming doctor.experience_years)
  const experienceYears = doctor.experience_years || 14;
  const experienceText = `${experienceYears}+ Years`;

  // Format patient count (doctor.total_patients or default)
  const patientCount = doctor.total_patients ? `${doctor.total_patients}+` : '2.5k+';

  // Rating
  const rating = doctor.rating || 4.9;
  const totalReviews = doctor.total_reviews || 412;

  return (
    <div className="doctor-profile-layout">
      <Sidebar />
      <div className="doctor-profile-main">
        <Navbar />
        <main className="doctor-profile-content">
          {/* Back Action */}
          <div className="back-action">
            <button onClick={handleBack} className="back-btn">
              <span className="material-symbols-outlined">arrow_back</span>
              <span>Back to Directory</span>
            </button>
          </div>

          <div className="profile-grid">
            {/* Left Column: Doctor Info */}
            <div className="profile-left">
              {/* Header Card */}
              <div className="header-card">
                <div className="header-card-inner">
                  <div className="doctor-avatar-wrapper">
                    <img
                      src={doctor.user?.profile_picture || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxasIRmrKJpdVsrmiAKt-osFAV2nMfuB2GJEYreufketjPoHtbeavJ03mpH_BNF8a3JGagklNjsZZl-EHnROHmMxpk1n5atuwzSBrEE_yVbhkDS3166e3wzqc4S4WW5pmP2exnPn17jME_EEMqC7Cemqbz_pd9lKOFkY-e7SQKRl84KEJly2niLyjoB7zLas8nLeq64osV7SgA4NQCkukUxWYXKyesVeNwvYY2YgJ1sBUZXQzCXSpl2q7pRf5DuYio7F1pMeJ-RQCk'}
                      alt={doctor.name}
                      className="doctor-avatar"
                    />
                    <div className="verified-badge">
                      <span className="material-symbols-outlined">verified</span>
                      <span>Verified</span>
                    </div>
                  </div>
                  <div className="doctor-header-info">
                    <div className="specialty-tag">{doctor.specialization?.name || 'Specialist'}</div>
                    <h1>Dr. {doctor.name || doctor.user?.full_name}</h1>
                    <p className="doctor-specialty-text">{doctor.specialization?.name}</p>
                    <div className="stats-grid">
                      <div className="stat">
                        <p className="stat-label">Experience</p>
                        <p className="stat-value">{experienceText}</p>
                      </div>
                      <div className="stat">
                        <p className="stat-label">Patients</p>
                        <p className="stat-value">{patientCount}</p>
                      </div>
                      <div className="stat">
                        <p className="stat-label">Reviews</p>
                        <p className="stat-value">{rating} <span className="material-symbols-outlined star-icon">star</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="section">
                <h2>
                  <span className="material-symbols-outlined">person_search</span>
                  Professional Summary
                </h2>
                <p>{doctor.bio || 'Dr. Thorne specializes in complex cardiovascular interventions and preventive heart health. Having practiced at the Johns Hopkins Hospital for nearly a decade, he brings a depth of expertise in treating hypertensive heart disease and arrhythmias. He is known for a patient-centric approach that combines cutting-edge technology with empathetic communication.'}</p>
              </div>

              {/* Qualifications & Specialized Services */}
              <div className="qualifications-grid">
                <div className="qualifications-card">
                  <h3>
                    <span className="material-symbols-outlined">school</span>
                    Qualifications
                  </h3>
                  <ul>
                    {doctor.qualifications ? (
                      doctor.qualifications.split('\n').map((item, idx) => (
                        <li key={idx}>
                          <div className="bullet"></div>
                          <div>
                            <strong>{item.split(',')[0]}</strong>
                            <span>{item.split(',')[1] || ''}</span>
                          </div>
                        </li>
                      ))
                    ) : (
                      <>
                        <li><div className="bullet"></div><div><strong>MD - Cardiology</strong><span>Harvard Medical School, 2008</span></div></li>
                        <li><div className="bullet"></div><div><strong>Fellowship in Interventional Cardiology</strong><span>Mayo Clinic, 2011</span></div></li>
                      </>
                    )}
                  </ul>
                </div>
                <div className="services-card">
                  <h3>
                    <span className="material-symbols-outlined">local_hospital</span>
                    Specialized Services
                  </h3>
                  <div className="services-tags">
                    {doctor.services ? (
                      doctor.services.split(',').map((service, idx) => (
                        <span key={idx} className="service-tag">{service.trim()}</span>
                      ))
                    ) : (
                      <>
                        <span className="service-tag">Angioplasty</span>
                        <span className="service-tag">Heart Failure Mgmt</span>
                        <span className="service-tag">ECG Analysis</span>
                        <span className="service-tag">Stress Testing</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Testimonials */}
              <div className="testimonials-section">
                <div className="testimonials-header">
                  <h2>
                    <span className="material-symbols-outlined">reviews</span>
                    Patient Testimonials
                  </h2>
                  <button className="see-all-btn">See all {totalReviews} reviews</button>
                </div>
                <div className="testimonials-grid">
                  <div className="testimonial-card">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined">star</span>
                      ))}
                    </div>
                    <p>"Dr. {doctor.name?.split(' ')[0]} is incredibly thorough. He explained my treatment plan in a way that actually made sense. I finally feel in control of my heart health."</p>
                    <div className="patient-info">
                      <div className="avatar-placeholder">SK</div>
                      <div>
                        <strong>Sarah K.</strong>
                        <span>Verified Patient • 2 weeks ago</span>
                      </div>
                    </div>
                  </div>
                  <div className="testimonial-card">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined">star</span>
                      ))}
                    </div>
                    <p>"Professional, punctual, and highly skilled. The Clinical Sanctuary facilities are also world-class. Highly recommend for any cardiac needs."</p>
                    <div className="patient-info">
                      <div className="avatar-placeholder">ML</div>
                      <div>
                        <strong>Marcus L.</strong>
                        <span>Verified Patient • 1 month ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Booking Widget */}
            <div className="profile-right">
              <div className="booking-widget">
                <div className="widget-header">
                  <h3>Schedule Appointment</h3>
                  <p>In-person & Telehealth available</p>
                </div>
                <div className="widget-content">
                  <BookingCalendar
                    doctorId={doctor.id}
                    onClose={() => setShowCalendar(false)}
                    onSuccess={handleBookingSuccess}
                  />
                </div>
              </div>

              {/* Location Insight */}
              <div className="location-card">
                <div className="location-header">
                  <span className="material-symbols-outlined">location_on</span>
                  <div>
                    <h4>Main Campus Branch</h4>
                    <p>Medical Plaza East, Suite 402<br/>221B Baker St, London, UK</p>
                  </div>
                </div>
                <div className="map-placeholder">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ6mjT_YCQRRPlHmZWoJaXgP5Cb5LGphlYJwiiqbwSZk8XhadN7yMetiPRv8o4UKpvo6WLEBwBlIsf0MjlacD9-f7zGx9My6tGGZX4r5eQIH3_xTbRfxT4pLC1Vc-W1e4EzIEGK7bopPjNoOhbiFFsYYmYVOSZHKjxkyW9y7ALSeuv7TBorw6cEZzY3Qhz-QK78jCuq2fd-cN_Sjs-h8t9ZGG5ExPs1uL7R4EDpTehSTgLVHnDbXur9xXFeKZUm7wX9kzen8_BWXDp"
                    alt="Map"
                  />
                  <div className="map-overlay">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DoctorProfile;