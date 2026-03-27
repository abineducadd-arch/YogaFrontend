import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Clinical Sanctuary</div>
      <div className="sidebar-profile">
        <div className="profile-avatar">
          {user?.profile_picture ? (
            <img src={user.profile_picture} alt={user.full_name} />
          ) : (
            <span className="avatar-placeholder">
              {user?.first_name?.[0]}{user?.last_name?.[0]}
            </span>
          )}
        </div>
        <div className="profile-info">
          <p className="profile-name">{user?.full_name || user?.username}</p>
          <p className="profile-id">Patient ID: {user?.id}</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
          <span className="material-symbols-outlined">dashboard</span>
          Dashboard
        </Link>
        <Link to="/appointments" className={isActive('/appointments') ? 'active' : ''}>
          <span className="material-symbols-outlined">calendar_today</span>
          Appointments
        </Link>
        <Link to="/medical-records" className={isActive('/medical-records') ? 'active' : ''}>
          <span className="material-symbols-outlined">folder_shared</span>
          Medical Records
        </Link>
        <Link to="/messages" className={isActive('/messages') ? 'active' : ''}>
          <span className="material-symbols-outlined">mail</span>
          Messages
        </Link>
        <Link to="/settings" className={isActive('/profile') ? 'active' : ''}>
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
      </nav>
      <div className="sidebar-footer">
        <button className="btn-book-appointment" onClick={() => navigate('/doctors')}>
          Book Appointment
        </button>
        <Link to="/help-center" className="sidebar-help">
          <span className="material-symbols-outlined">help</span>
          Help Center
        </Link>
        <button onClick={handleLogout} className="sidebar-logout">
          <span className="material-symbols-outlined">logout</span>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;