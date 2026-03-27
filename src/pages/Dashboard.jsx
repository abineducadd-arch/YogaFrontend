import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/Layout/DashBoardLayout/DashBoardLayout';
import api from '../services/api';
import { useAuth } from '../store/AuthContext';
import './Dashboard.css';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [recentRecords, setRecentRecords] = useState([]);
  const [healthScore, setHealthScore] = useState(98);
  const [nextCheckup, setNextCheckup] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch upcoming appointments
        const appointmentsRes = await api.get('/appointments/?status=pending,confirmed');
        // Sort by date and time, take first 2
        const upcoming = appointmentsRes.data.results || appointmentsRes.data;
        setUpcomingAppointments(upcoming.slice(0, 2));

        // Fetch recent medical records
        const recordsRes = await api.get('/medical-records/');
        const records = recordsRes.data.results || recordsRes.data;
        setRecentRecords(records.slice(0, 3));

        // In a real app, you'd compute health score from backend
        // For demo, we keep the static value
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-spinner">Loading your health data...</div>
      </DashboardLayout>
    );
  }

  return (
    
      <div className="dashboard-container">
      <Navbar/>
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-text">
            <h1>Welcome back, {user?.full_name || 'Patient'}!</h1>
            <p>Your health journey continues here.</p>
          </div>
          <div className="health-score">
            <div className="score-badge">
              <span className="material-symbols-outlined">favorite</span>
              <span>Health Score</span>
              <strong>{healthScore}</strong>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="dashboard-grid">
          {/* Quick Actions Card */}
          <div className="card quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-list">
              <Link to="/appointments" className="action-btn primary">
                <span className="material-symbols-outlined">add_circle</span>
                Book Appointment
              </Link>
              <Link to="/medical-records" className="action-btn secondary">
                <span className="material-symbols-outlined">folder_shared</span>
                View Records
              </Link>
              <button className="action-btn tertiary">
                <span className="material-symbols-outlined">chat</span>
                Message Support
              </button>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="card appointments">
            <div className="card-header">
              <h3>Upcoming Appointments</h3>
              <Link to="/appointments" className="view-all">View All</Link>
            </div>
            {upcomingAppointments.length === 0 ? (
              <p className="empty-state">No upcoming appointments. Book one now!</p>
            ) : (
              <div className="appointments-list">
                {upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="appointment-item">
                    <div className="appointment-date">
                      <span className="day">{new Date(apt.date).getDate()}</span>
                      <span className="month">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div className="appointment-details">
                      <h4>Dr. {apt.doctor?.name || 'Doctor'}</h4>
                      <p>{apt.doctor?.specialization_name || 'Specialist'}</p>
                      <span className="time">{apt.time}</span>
                    </div>
                    <span className={`status ${apt.status}`}>{apt.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Medical Records */}
          <div className="card records">
            <div className="card-header">
              <h3>Recent Medical Records</h3>
              <Link to="/medical-records" className="view-all">View All</Link>
            </div>
            {recentRecords.length === 0 ? (
              <p className="empty-state">No records available yet.</p>
            ) : (
              <div className="records-list">
                {recentRecords.map((record) => (
                  <div key={record.id} className="record-item">
                    <div className="record-icon">
                      <span className="material-symbols-outlined">
                        {record.record_type === 'lab' ? 'science' : 'description'}
                      </span>
                    </div>
                    <div className="record-details">
                      <h4>{record.title}</h4>
                      <p>{record.record_type_display}</p>
                      <span>{new Date(record.date_issued).toLocaleDateString()}</span>
                    </div>
                    <a href={record.file_url} className="download-btn" target="_blank" rel="noopener noreferrer">
                      <span className="material-symbols-outlined">download</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Wellness Insight */}
          <div className="card wellness">
            <div className="insight-header">
              <h3>Wellness Insight</h3>
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div className="insight-score">
              <span className="score">{healthScore}</span>
              <span className="label">Health Score</span>
            </div>
            <p className="insight-text">Your metrics are within optimal range for your age group.</p>
            <div className="next-checkup">
              <span className="material-symbols-outlined">event_available</span>
              <div>
                <p>Next Checkup</p>
                <strong>Oct 24, 2024</strong>
              </div>
            </div>
          </div>

          {/* Featured Specialties (like homepage) */}
          <div className="card specialties">
            <h3>Popular Specialties</h3>
            <div className="specialties-grid">
              <div className="specialty">
                <span className="material-symbols-outlined">favorite</span>
                <span>Cardiology</span>
                <small>120+ doctors</small>
              </div>
              <div className="specialty">
                <span className="material-symbols-outlined">dentistry</span>
                <span>Dentistry</span>
                <small>85+ doctors</small>
              </div>
              <div className="specialty">
                <span className="material-symbols-outlined">dermatology</span>
                <span>Dermatology</span>
                <small>94+ doctors</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default Dashboard;