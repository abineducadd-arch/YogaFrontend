import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Layout/Sidebar";
import api from "../services/api";
import { useAuth } from "../store/AuthContext";
import "./Appointments.css";
import BookingCalendar from "../components/BookingCalendar";
import { useNavigate } from "react-router-dom";
const Appointments = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);
  const menuButtonRef = useRef(null);

  const navigate = useNavigate();

  // Close sidebar when window resizes to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only close on mobile (screen width <= 768px) and when sidebar is open
      if (window.innerWidth <= 768 && isSidebarOpen) {
        // Check if click is outside sidebar and not on the menu button
        if (
          sidebarRef.current &&
          !sidebarRef.current.contains(event.target) &&
          menuButtonRef.current &&
          !menuButtonRef.current.contains(event.target)
        ) {
          setIsSidebarOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSidebarOpen]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/");
      setAppointments(response.data.results || response.data);
    } catch (err) {
      console.error("Failed to fetch appointments", err);
      setError("Unable to load appointments. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?"))
      return;
    try {
      await api.post(`/appointments/${id}/cancel/`);
      fetchAppointments();
    } catch (err) {
      alert("Failed to cancel appointment. Please try again.");
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "confirmed":
        return "status-confirmed";
      case "pending":
        return "status-pending";
      case "cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  };

  const getVisitType = (appointment) => {
    return appointment.notes?.toLowerCase().includes("virtual")
      ? "virtual"
      : "in-person";
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const upcoming = appointments
    .filter((apt) => {
      const aptDate = new Date(apt.date + "T" + apt.time);
      return aptDate >= new Date() && apt.status !== "cancelled";
    })
    .sort(
      (a, b) =>
        new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time),
    );

  const past = appointments
    .filter((apt) => {
      const aptDate = new Date(apt.date + "T" + apt.time);
      return aptDate < new Date() || apt.status === "cancelled";
    })
    .sort(
      (a, b) =>
        new Date(b.date + "T" + b.time) - new Date(a.date + "T" + a.time),
    );

  const displayedAppointments = activeTab === "upcoming" ? upcoming : past;

  if (loading) {
    return (
      <div className="appointments-layout">
        <div
          ref={sidebarRef}
          className={`sidebar-wrapper ${isSidebarOpen ? "sidebar-open" : ""}`}
        >
          <Sidebar />
        </div>
        <div className="appointments-main">
          <div className="loading-container">Loading your appointments...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="appointments-layout">
      {/* Sidebar wrapper with ref for click-outside detection */}
      <div
        ref={sidebarRef}
        className={`sidebar-wrapper ${isSidebarOpen ? "sidebar-open" : ""}`}
      >
        <Sidebar />
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && window.innerWidth <= 768 && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      <div className="appointments-main">
        {/* Header with toggle button */}
        <header className="appointments-header">
          <div className="header-left">
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              onClick={toggleSidebar}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div>
              <h1>My Appointments</h1>
              <p>
                Manage your upcoming clinical visits and view medical history.
              </p>
            </div>
          </div>
          <div className="tab-switcher">
            <button
              className={activeTab === "upcoming" ? "active" : ""}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              className={activeTab === "past" ? "active" : ""}
              onClick={() => setActiveTab("past")}
            >
              Past
            </button>
          </div>
        </header>

        <div className="appointments-container">
          <div className="appointments-grid">
            {/* Main appointments list (same as before) */}
            <section className="appointments-list">
              {displayedAppointments.length === 0 ? (
                <div className="empty-state">
                  <span className="material-symbols-outlined">event_busy</span>
                  <p>No {activeTab} appointments found.</p>
                  {activeTab === "upcoming" && (
                    <button
                      className="btn-book"
                      onClick={() => navigate("/book-appointment")}
                    >
                      Book an Appointment
                    </button>
                  )}
                </div>
              ) : (
                displayedAppointments.map((apt) => (
                  <div key={apt.id} className="appointment-card">
                    <div
                      className={`card-indicator ${getVisitType(apt)}`}
                    ></div>
                    <div className="card-content">
                      <div className="doctor-info">
                        <img
                          src={
                            apt.doctor?.user?.profile_picture ||
                            "/default-doctor.png"
                          }
                          alt={apt.doctor?.name}
                          className="doctor-avatar"
                        />
                        <div>
                          <h3>Dr. {apt.doctor?.name || "Doctor"}</h3>
                          <p>
                            {apt.doctor?.specialization_name || "Specialist"}
                          </p>
                        </div>
                        <div className="badge-container">
                          <span className={`time-badge ${getVisitType(apt)}`}>
                            {getVisitType(apt) === "virtual"
                              ? "In 2 hours"
                              : "In 3 days"}
                          </span>
                          <span className={`visit-type ${getVisitType(apt)}`}>
                            <span className="material-symbols-outlined">
                              {getVisitType(apt) === "virtual"
                                ? "videocam"
                                : "location_on"}
                            </span>
                            {getVisitType(apt) === "virtual"
                              ? "Virtual Visit"
                              : "In-Person"}
                          </span>
                        </div>
                      </div>
                      <div className="appointment-datetime">
                        <div className="date">
                          <span className="material-symbols-outlined">
                            calendar_month
                          </span>
                          <span>{formatDate(apt.date)}</span>
                        </div>
                        <div className="time">
                          <span className="material-symbols-outlined">
                            schedule
                          </span>
                          <span>{apt.time}</span>
                        </div>
                        <span
                          className={`status-badge ${getStatusClass(apt.status)}`}
                        >
                          {apt.status}
                        </span>
                      </div>
                      <div className="action-buttons">
                        {apt.status === "confirmed" &&
                          getVisitType(apt) === "virtual" && (
                            <button className="btn-primary">
                              Join Video Call
                            </button>
                          )}
                        {apt.status === "confirmed" &&
                          getVisitType(apt) === "in-person" && (
                            <button className="btn-secondary">
                              Get Directions
                            </button>
                          )}
                        {apt.status === "pending" && (
                          <>
                            <button className="btn-outline">Reschedule</button>
                            <button
                              className="btn-danger"
                              onClick={() => cancelAppointment(apt.id)}
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {apt.status === "confirmed" && (
                          <button className="btn-outline">Reschedule</button>
                        )}
                        {apt.status === "completed" && (
                          <button className="btn-outline">View Summary</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </section>

            {/* Sidebar widgets */}
            <aside className="appointments-sidebar">
              {/* Calendar Widget (same as before) */}
              <BookingCalendar />
              {/* Preparation Tip */}
              <div className="tip-card">
                <span className="material-symbols-outlined">lightbulb</span>
                <h4>Telehealth Prep Tip</h4>
                <p>
                  Ensure a quiet environment and stable internet connection at
                  least 5 minutes before your call with Dr. Thorne.
                </p>
                <button className="tip-button">Checklist for Patients</button>
              </div>

              {/* Help Center Promo */}
              <div className="help-card">
                <div className="help-header">
                  <span className="material-symbols-outlined">
                    support_agent
                  </span>
                  <h4>Need Help?</h4>
                </div>
                <p>
                  Facing issues joining the call or need to contact your
                  provider directly?
                </p>
                <button className="help-button">Chat with Support</button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
