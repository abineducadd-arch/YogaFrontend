import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from '../Layout/Sidebar.jsx'
import Navbar from '../Navbar.jsx'
import api from "../../services/api.js";
import "./BookAppointment.css";

const BookAppointment = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get("/doctors/");
      setDoctors(response.data.results || response.data);
    } catch (err) {
      console.error("Failed to fetch doctors", err);
      setError("Unable to load doctors. Please try again.");
    } finally {
      setLoadingDoctors(false);
    }
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate("");
    setSelectedTime("");
    setAvailableSlots([]);
  };

  const handleDateChange = async (e) => {
    const rawDate = e.target.value;
    // If no date, reset everything
    if (!rawDate) {
      setSelectedDate("");
      setSelectedTime("");
      setAvailableSlots([]);
      return;
    }
    // Ensure we only take the first 10 characters (YYYY-MM-DD)
    const cleanDate = rawDate.substring(0, 10);
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(cleanDate)) {
      setError("Invalid date format. Please select a valid date.");
      return;
    }
    setSelectedDate(cleanDate);
    setSelectedTime("");

    if (selectedDoctor && cleanDate) {
      setLoadingSlots(true);
      try {
        const response = await api.get(
          `/doctors/${selectedDoctor.id}/available-slots/`,
          {
            params: { date: cleanDate },
          }
        );
        setAvailableSlots(response.data.slots || []);
      } catch (err) {
        console.error("Failed to fetch slots", err);
        setError("Unable to load available times.");
      } finally {
        setLoadingSlots(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      setError("Please select doctor, date, and time.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await api.post("/appointments/book/", {
        doctor_id: selectedDoctor.id,
        date: selectedDate,
        time: selectedTime,
      });
      setSuccess("Appointment booked successfully!");
      setTimeout(() => {
        navigate("/appointments");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Booking failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="book-appointment-layout">
      <Sidebar />
      <div className="book-appointment-main">
        <Navbar />
        <div className="book-appointment-content">
          <div className="page-header">
            <h1>Book an Appointment</h1>
            <p>
              Select a doctor, choose a date, and pick an available time slot.
            </p>
          </div>

          <div className="booking-form">
            {/* Doctor Selection */}
            <div className="doctor-selection">
              <h3>Step 1: Choose a Doctor</h3>
              <div className="search-doctors">
                <input
                  type="text"
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {loadingDoctors ? (
                <div className="loading">Loading doctors...</div>
              ) : (
                <div className="doctors-grid">
                  {filteredDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className={`doctor-card ${selectedDoctor?.id === doctor.id ? "selected" : ""}`}
                      onClick={() => handleDoctorSelect(doctor)}
                    >
                      <div className="doctor-avatar">
                        <img
                          src={doctor.profile_picture || "/default-doctor.png"}
                          alt={doctor.name}
                        />
                      </div>
                      <div className="doctor-info">
                        <h4>{doctor.name}</h4>
                        <p>{doctor.specialization_name}</p>
                        <span className="fee">${doctor.consultation_fee}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date & Time Selection */}
            {selectedDoctor && (
              <div className="datetime-selection">
                <h3>Step 2: Select Date & Time</h3>
                <div className="date-picker">
                  <label>Appointment Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                {selectedDate && (
                  <div className="time-slots">
                    <label>Available Time Slots</label>
                    {loadingSlots ? (
                      <div className="loading">Loading available slots...</div>
                    ) : availableSlots.length > 0 ? (
                      <div className="slots-grid">
                        {availableSlots.map((slot) => (
                          <button
                            key={slot}
                            className={`slot-btn ${selectedTime === slot ? "selected" : ""}`}
                            onClick={() => setSelectedTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="no-slots">
                        No available slots for this date.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            {selectedDoctor && selectedDate && selectedTime && (
              <div className="booking-summary">
                <h3>Booking Summary</h3>
                <p>
                  <strong>Doctor:</strong> {selectedDoctor.name}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(selectedDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Time:</strong> {selectedTime}
                </p>
                <p>
                  <strong>Fee:</strong> ${selectedDoctor.consultation_fee}
                </p>
                <button
                  className="submit-btn"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? "Booking..." : "Confirm Appointment"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;