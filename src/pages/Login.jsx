import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';
import PublicLayout from '../components/Layout/PublicLayout/PublicLayout';
import './Login.css';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Show success message after registration
  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Clear the state to avoid showing message again on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      // Redirect happens inside login function
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="login-container">
        <div className="login-card">
          {/* Brand Side */}
          <div className="brand-side">
            <div className="brand-content">
              <div className="brand-label">The Medical Hub</div>
              <h1>
                Your recovery <br />
                starts with <br />
                <span>precision.</span>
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

          {/* Form Side */}
          <div className="form-side">
            <div className="tabs">
              <button className="active">Login</button>
              <Link to="/register" className="tab">Register</Link>
            </div>

            <div className="form-container">
              <h2>Welcome back</h2>
              <p>Please enter your details to access your dashboard.</p>

              {successMessage && (
                <div className="success-message">{successMessage}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="role-toggle">
                  <button
                    type="button"
                    className={role === 'patient' ? 'active' : ''}
                    onClick={() => setRole('patient')}
                  >
                    Patient
                  </button>
                  <button
                    type="button"
                    className={role === 'doctor' ? 'active' : ''}
                    onClick={() => setRole('doctor')}
                  >
                    Doctor
                  </button>
                </div>

                <div className="input-group">
                  <label>Email Address</label>
                  <div className="input-icon">
                    <span className="material-symbols-outlined">mail</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@clinicalsanctuary.com"
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <div className="label-row">
                    <label>Password</label>
                    <a href="#" className="forgot-link">Forgot?</a>
                  </div>
                  <div className="input-icon">
                    <span className="material-symbols-outlined">lock</span>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label htmlFor="remember">Remember this device for 30 days</label>
                </div>

                {error && <div className="error-message">{error}</div>}

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In to Sanctuary'}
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
                By signing in, you agree to our <a href="#">Privacy Policy</a> and{' '}
                <a href="#">Terms of Service</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default Login;