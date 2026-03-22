import { useState, useEffect } from 'react';
import api from '../services/api';
import DoctorCard from '../components/Doctors/DoctorCard';
import FilterBar from '../components/Doctors/FilterBar';
import './Doctors.css'; // custom page CSS

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ specialty: '', location: '' });

  useEffect(() => {
    fetchDoctors();
  }, [filters]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.specialty) params.append('specialty', filters.specialty);
      if (filters.location) params.append('location', filters.location);
      const response = await api.get(`/doctors/?${params.toString()}`);
      setDoctors(response.data.results);
    } catch (error) {
      console.error('Failed to fetch doctors', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctors-page">
      <div className="container">
        <header className="page-header">
          <h1>Find a Doctor</h1>
          <p>Connect with top-rated specialists near you.</p>
        </header>
        <FilterBar filters={filters} setFilters={setFilters} />
        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="doctors-grid">
            {doctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;