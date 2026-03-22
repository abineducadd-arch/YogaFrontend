import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../store/AuthContext';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="container">
          <div className="logo">Clinical Sanctuary</div>
          <nav className="nav-links">
            <Link to="/dashboard" className="active">Dashboard</Link>
            <Link to="/appointments">Appointments</Link>
            <Link to="/medical-records">Medical Records</Link>
            <Link to="/doctors">Find Doctors</Link>
          </nav>
          <div className="user-menu">
            <span className="user-name">{user?.full_name || user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>
      <main className="dashboard-main">{children}</main>
    </div>
  );
};

export default DashboardLayout;