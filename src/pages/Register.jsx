import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import PublicLayout from "../components/Layout/PublicLayout/PublicLayout";
import api from "../services/api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("patient");
  const [specializations, setSpecializations] = useState([]);
  
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone: "",
    date_of_birth: "",
  });

  const [doctorData, setDoctorData] = useState({
    specialization_id: "",
    qualifications: "",
    experience_years: "",
    bio: "",
    consultation_fee: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (role === "doctor") {
      const fetchSpecializations = async () => {
        try {
          const response = await api.get("/specializations/");
          setSpecializations(response.data.results || response.data);
        } catch (err) {
          console.error("Failed to fetch specializations", err);
        }
      };
      fetchSpecializations();
    }
  }, [role]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDoctorChange = (e) => {
    setDoctorData({
      ...doctorData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (!agreeTerms) {
      setError("You must agree to the Terms of Service and Privacy Policy");
      setLoading(false);
      return;
    }

    const userPayload = {
      username: formData.email,
      email: formData.email,
      first_name: formData.first_name,
      last_name: formData.last_name,
      password: formData.password,
      confirm_password: formData.confirm_password,
      role: role,
      phone: formData.phone,
      date_of_birth: formData.date_of_birth || null,
    };

    let payload = userPayload;
    if (role === "doctor") {
      if (!doctorData.specialization_id) {
        setError("Please select a specialization");
        setLoading(false);
        return;
      }
      if (!doctorData.qualifications) {
        setError("Please enter your qualifications");
        setLoading(false);
        return;
      }
      if (!doctorData.experience_years) {
        setError("Please enter years of experience");
        setLoading(false);
        return;
      }
      if (!doctorData.consultation_fee) {
        setError("Please enter consultation fee");
        setLoading(false);
        return;
      }

      payload = {
        ...userPayload,
        doctor_profile: {
          specialization_id: parseInt(doctorData.specialization_id),
          qualifications: doctorData.qualifications,
          experience_years: parseInt(doctorData.experience_years),
          bio: doctorData.bio,
          consultation_fee: parseFloat(doctorData.consultation_fee),
        },
      };
    }

    try {
      await api.post("/users/register/", payload);
      navigate("/login", {
        state: { message: "Registration successful! Please log in." },
      });
    } catch (err) {
      if (err.response?.data) {
        const errors = err.response.data;
        if (errors.email) setError(errors.email[0]);
        else if (errors.username) setError(errors.username[0]);
        else if (errors.password) setError(errors.password[0]);
        else if (errors.doctor_profile) {
          const doctorErrors = errors.doctor_profile;
          if (doctorErrors.specialization_id) setError(doctorErrors.specialization_id[0]);
          else if (doctorErrors.consultation_fee) setError(doctorErrors.consultation_fee[0]);
          else setError("Invalid doctor profile data");
        } else {
          setError("Registration failed. Please try again.");
        }
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="register-container">
        <div className="register-card">
          <div className="brand-side">
            <div className="brand-content">
              <div className="brand-label">The Medical Hub</div>
              <h1>
                Join the <br />
                community of <br />
                <span>healers.</span>
              </h1>
            </div>
            <div className="trust-badge">
              <div className="badge">
                <span className="material-symbols-outlined">verified_user</span>
                <div>
                  <p>Secure Patient Portal</p>
                  <small>Encrypted healthcare records with 256-bit security standards.</small>
                </div>
              </div>
              <div className="testimonial">
                <div className="avatars">
                  <img src="/placeholder-avatar1.jpg" alt="Doctor" />
                  <img src="/placeholder-avatar2.jpg" alt="Doctor" />
                  <img src="/placeholder-avatar3.jpg" alt="Nurse" />
                </div>
                <p>Trusted by over 12,000 clinicians worldwide.</p>
              </div>
            </div>
            <div className="bg-pattern"></div>
          </div>

          <div className="form-side">
            <div className="tabs">
              <Link to="/login">
                <button>Login</button>
              </Link>
              <Link className="active" to="/register">
                <button>Register</button>
              </Link>
            </div>

            <div className="form-container">
              <h2>Create an account</h2>
              <p>Start your journey to better health today.</p>

              <form onSubmit={handleSubmit}>
                <div className="role-toggle">
                  <button
                    type="button"
                    className={role === "patient" ? "active" : ""}
                    onClick={() => setRole("patient")}
                  >
                    Patient
                  </button>
                  <button
                    type="button"
                    className={role === "doctor" ? "active" : ""}
                    onClick={() => setRole("doctor")}
                  >
                    Doctor
                  </button>
                </div>

                <div className="row">
                  <div className="input-group half">
                    <label>First Name</label>
                    <div className="input-icon">
                      <span className="material-symbols-outlined">person</span>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        placeholder="John"
                        required
                      />
                    </div>
                  </div>
                  <div className="input-group half">
                    <label>Last Name</label>
                    <div className="input-icon">
                      <span className="material-symbols-outlined">person</span>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label>Email Address</label>
                  <div className="input-icon">
                    <span className="material-symbols-outlined">mail</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@clinicalsanctuary.com"
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Phone Number</label>
                  <div className="input-icon">
                    <span className="material-symbols-outlined">phone</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="input-group half">
                    <label>Password</label>
                    <div className="input-icon">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                  <div className="input-group half">
                    <label>Confirm Password</label>
                    <div className="input-icon">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type="password"
                        name="confirm_password"
                        value={formData.confirm_password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label>Date of Birth (optional)</label>
                  <div className="input-icon">
                    <span className="material-symbols-outlined">cake</span>
                    <input
                      type="date"
                      name="date_of_birth"
                      value={formData.date_of_birth}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {role === "doctor" && (
                  <>
                    <div className="input-group">
                      <label>Specialization</label>
                      <div className="input-icon">
                        <span className="material-symbols-outlined">medical_services</span>
                        <select
                          name="specialization_id"
                          value={doctorData.specialization_id}
                          onChange={handleDoctorChange}
                          required
                        >
                          <option value="">Select Specialization</option>
                          {specializations.map((spec) => (
                            <option key={spec.id} value={spec.id}>
                              {spec.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="input-group">
                      <label>Qualifications</label>
                      <div className="input-icon">
                        <span className="material-symbols-outlined">school</span>
                        <input
                          type="text"
                          name="qualifications"
                          value={doctorData.qualifications}
                          onChange={handleDoctorChange}
                          placeholder="MD, PhD, etc."
                          required
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="input-group half">
                        <label>Experience (Years)</label>
                        <div className="input-icon">
                          <span className="material-symbols-outlined">timeline</span>
                          <input
                            type="number"
                            name="experience_years"
                            value={doctorData.experience_years}
                            onChange={handleDoctorChange}
                            placeholder="e.g., 5"
                            required
                          />
                        </div>
                      </div>
                      <div className="input-group half">
                        <label>Consultation Fee ($)</label>
                        <div className="input-icon">
                          <span className="material-symbols-outlined">payments</span>
                          <input
                            type="number"
                            name="consultation_fee"
                            value={doctorData.consultation_fee}
                            onChange={handleDoctorChange}
                            placeholder="e.g., 150"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="input-group">
                      <label>Bio (Optional)</label>
                      <div className="input-icon textarea-icon">
                        <span className="material-symbols-outlined">description</span>
                        <textarea
                          name="bio"
                          value={doctorData.bio}
                          onChange={handleDoctorChange}
                          rows="3"
                          placeholder="Tell patients about your approach and expertise..."
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                  />
                  <label htmlFor="terms">
                    I agree to the <a href="#">Terms of Service</a> and{" "}
                    <a href="#">Privacy Policy</a>
                  </label>
                </div>

                {error && <div className="error-message">{error}</div>}

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Creating account..." : "Create Account"}
                </button>
              </form>

              <div className="divider">
                <span>Or continue with</span>
              </div>

              <div className="social-buttons">
                <button className="social-btn">
                  <img src="/google-icon.svg" alt="Google" />
                  Google
                </button>
                <button className="social-btn">
                  <img src="/apple-icon.svg" alt="Apple" />
                  Apple ID
                </button>
              </div>
            </div>

            <div className="terms">
              <p>
                Already have an account? <Link to="/login">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default Register;