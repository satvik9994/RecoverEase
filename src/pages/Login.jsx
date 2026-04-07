import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Eye, EyeOff, ArrowRight, Mail, Lock } from 'lucide-react';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="login-page">
      {/* Background decoration */}
      <div className="login-bg-pattern" />
      <div className="login-bg-gradient" />

      <div className="login-container">
        {/* Left - Branding */}
        <div className="login-branding">
          <div className="login-brand-content">
            <Link to="/" className="login-logo">
              <div className="logo-icon">
                <Shield size={20} />
              </div>
              <span className="logo-text" style={{ color: 'white' }}>RecoverEase</span>
            </Link>
            <h1 className="login-brand-title">
              Streamline your <br />
              <span className="login-gradient-text">recovery operations</span>
            </h1>
            <p className="login-brand-desc">
              Manage cases, track agents, automate follow-ups, and recover more with AI-powered insights.
            </p>

            <div className="login-brand-stats">
              <div className="login-brand-stat">
                <span className="stat-val">₹150Cr+</span>
                <span className="stat-lbl">Recovered</span>
              </div>
              <div className="login-brand-stat">
                <span className="stat-val">500+</span>
                <span className="stat-lbl">Agents</span>
              </div>
              <div className="login-brand-stat">
                <span className="stat-val">98.5%</span>
                <span className="stat-lbl">Uptime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Login Form */}
        <div className="login-form-section">
          <div className="login-form-wrapper">
            <div className="login-form-header">
              <h2 className="text-2xl font-bold">Welcome back</h2>
              <p className="text-sm text-gray-500">Enter your credentials to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="login-input-wrapper">
                  <Mail size={16} className="login-input-icon" />
                  <input
                    type="email"
                    className="form-input login-input"
                    placeholder="admin@recovease.in"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="login-label-row">
                  <label className="form-label">Password</label>
                  <a href="#" className="login-forgot-link">Forgot password?</a>
                </div>
                <div className="login-input-wrapper">
                  <Lock size={16} className="login-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input login-input"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    required
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="login-remember">
                <label className="login-checkbox-label">
                  <input type="checkbox" className="login-checkbox" />
                  <span className="text-sm">Remember me for 30 days</span>
                </label>
              </div>

              <button
                type="submit"
                className={`btn btn-primary login-submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <span className="login-spinner" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <div className="login-divider">
              <span>or continue with</span>
            </div>

            <div className="login-social-buttons">
              <button className="login-social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A12 12 0 0 0 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A12 12 0 0 0 0 12c0 1.93.46 3.76 1.28 5.39l3.56-2.77v-.53z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11.5 11.5 0 0 0 12 1 12 12 0 0 0 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Google
              </button>
              <button className="login-social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                GitHub
              </button>
            </div>

            <p className="login-signup-link">
              Don't have an account? <a href="#">Start free trial</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
