import React, { useState, useEffect } from "react";
import api from "../services/api";
import "./BookingCalendar.css";

const BookingCalendar = ({ doctorId }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Fetch available dates – only if doctorId exists
  useEffect(() => {
    if (!doctorId) return;
    const fetchAvailableDates = async () => {
      try {
        const response = await api.get(`/doctors/${doctorId}/available-dates/`, {
          params: { year, month: month + 1 },
        });
        setAvailableDates(response.data.dates || []);
      } catch (err) {
        console.error("Failed to fetch available dates", err);
        setError("Could not load available dates.");
      }
    };
    fetchAvailableDates();
  }, [year, month, doctorId]);

  // Fetch time slots – only if doctorId and selectedDate exist
  useEffect(() => {
    if (!doctorId || !selectedDate) return;
    const fetchTimeSlots = async () => {
      setLoading(true);
      setError("");
      try {
        const formattedDate = selectedDate.toISOString().split("T")[0];
        const response = await api.get(`/doctors/${doctorId}/available-slots/`, {
          params: { date: formattedDate },
        });
        setTimeSlots(response.data.slots || []);
        setSelectedTime(null);
      } catch (err) {
        console.error("Failed to fetch time slots", err);
        setError("Could not load time slots.");
      } finally {
        setLoading(false);
      }
    };
    fetchTimeSlots();
  }, [selectedDate, doctorId]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1));
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
    setSelectedDate(null);
  };

  const handleDateClick = (day) => {
    const date = new Date(year, month, day);
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) return;
    setSubmitting(true);
    setError("");
    setSuccess("");
    try {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      await api.post("/appointments/book/", {
        doctor_id: doctorId,
        date: formattedDate,
        time: selectedTime,
      });
      setSuccess("Appointment booked successfully!");
      setSelectedDate(null);
      setSelectedTime(null);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.detail || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // If no doctorId provided, show a placeholder
  if (!doctorId) {
    return (
      <div className="booking-calendar-widget">
        <div className="calendar-header">
          <h3>Select a Doctor</h3>
        </div>
        <div className="empty-calendar">
          <span className="material-symbols-outlined">person_search</span>
          <p>Choose a doctor to see available appointments</p>
        </div>
      </div>
    );
  }

  // Generate calendar days
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const isDateAvailable = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return availableDates.includes(dateStr);
  };

  return (
    <div className="booking-calendar-widget">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>◀</button>
        <h3>{monthNames[month]} {year}</h3>
        <button onClick={handleNextMonth}>▶</button>
      </div>
      <div className="weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="dates-grid">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="empty-cell" />
        ))}
        {Array.from({ length: totalDays }, (_, i) => {
          const day = i + 1;
          const available = isDateAvailable(day);
          const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === month;
          return (
            <div
              key={day}
              className={`date-cell ${available ? "available" : "unavailable"} ${isSelected ? "selected" : ""}`}
              onClick={() => available && handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="time-slots-container">
          <h4>Available Times for {selectedDate.toLocaleDateString()}</h4>
          {loading ? (
            <div className="loading-slots">Loading time slots...</div>
          ) : timeSlots.length > 0 ? (
            <div className="slots-grid">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  className={`slot-btn ${selectedTime === slot ? "selected" : ""}`}
                  onClick={() => handleTimeSelect(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <div className="no-slots">No slots available for this date.</div>
          )}
        </div>
      )}

      {selectedTime && (
        <div className="booking-action">
          <button
            className="book-btn"
            onClick={handleBooking}
            disabled={submitting}
          >
            {submitting ? "Booking..." : "Book Appointment"}
          </button>
        </div>
      )}

      {error && <div className="error-msg">{error}</div>}
      {success && <div className="success-msg">{success}</div>}
    </div>
  );
};

export default BookingCalendar;