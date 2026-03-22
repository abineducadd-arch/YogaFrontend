import { Link } from 'react-router-dom';
import './DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card">
      <div className="doctor-card__image">
        <img
          src={doctor.user?.profile_picture || '/default-avatar.png'}
          alt={doctor.user?.full_name}
        />
      </div>
      <div className="doctor-card__content">
        <h3>{doctor.name}</h3>
        <p className="specialty">{doctor.specialization_name}</p>
        <div className="rating">
          <span className="stars">★</span> {doctor.rating} ({doctor.total_reviews} reviews)
        </div>
        <div className="fee">${doctor.consultation_fee}</div>
        <Link to={`/doctors/${doctor.id}`} className="btn btn-primary">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;