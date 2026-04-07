import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, BarChart3, Users, MapPin, Bell, CreditCard,
  Briefcase, TrendingUp, CheckCircle2, ArrowRight, Star,
  ChevronRight, Zap, Lock, Globe, Phone, Mail, Menu, X
} from 'lucide-react';
import { pricingPlans } from '../data/mockData';
import './Landing.css';

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: <Briefcase size={24} />, title: 'Smart Case Management', desc: 'Track every recovery case with detailed borrower profiles, document attachments, and complete audit trails.', color: '#3b82f6' },
    { icon: <Users size={24} />, title: 'Agent Performance', desc: 'Monitor agent efficiency with scoring systems, daily activity logs, and real-time performance analytics.', color: '#8b5cf6' },
    { icon: <MapPin size={24} />, title: 'GPS Live Tracking', desc: 'Track agent locations in real-time with GPS-based field tracking and route optimization.', color: '#06b6d4' },
    { icon: <Bell size={24} />, title: 'Automated Notifications', desc: 'Send SMS and WhatsApp reminders to borrowers automatically with customizable templates.', color: '#f59e0b' },
    { icon: <BarChart3 size={24} />, title: 'Advanced Analytics', desc: 'Comprehensive reports with recovery trends, agent comparisons, and exportable data in PDF/Excel.', color: '#10b981' },
    { icon: <CreditCard size={24} />, title: 'Payment Tracking', desc: 'Record and verify recovery payments with complete transaction history and gateway integration.', color: '#ec4899' },
    { icon: <Zap size={24} />, title: 'AI Risk Scoring', desc: 'Predict recovery probability with AI-powered risk scoring models trained on historical data.', color: '#6366f1' },
    { icon: <Lock size={24} />, title: 'RBI Compliant', desc: 'Built with Indian regulatory compliance in mind — SARFAESI, DRA, and RBI guidelines.', color: '#14b8a6' },
  ];

  const stats = [
    { value: '₹150Cr+', label: 'Recovered' },
    { value: '500+', label: 'Agents' },
    { value: '12,000+', label: 'Cases' },
    { value: '98.5%', label: 'Uptime' },
  ];

  const problems = [
    'Manual tracking with spreadsheets',
    'Delayed follow-ups costing lakhs',
    'No visibility into agent activities',
    'Poor communication with borrowers',
    'Lack of real-time reporting',
    'Non-compliant recovery processes',
  ];

  return (
    <div className="landing">
      {/* Navigation */}
      <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="logo-icon"><Shield size={20} /></div>
            <span className="logo-text">RecoverEase</span>
          </Link>
          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="landing-nav-actions">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/login" className="btn btn-primary">Get Demo</Link>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <Link to="/login" className="btn btn-primary w-full">Get Demo</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={14} />
              Trusted by 50+ Recovery Agencies Across India
            </div>
            <h1 className="hero-title">
              Automate Your<br />
              <span className="hero-gradient-text">Loan Recovery Operations</span>
            </h1>
            <p className="hero-subtitle">
              End-to-end SaaS platform for Indian banks and recovery agencies — manage cases,
              track agents, automate follow-ups, and recover more with AI-powered insights.
            </p>
            <div className="hero-cta">
              <Link to="/login" className="btn btn-primary btn-lg hero-btn-primary">
                Start Free Trial <ArrowRight size={18} />
              </Link>
              <a href="#features" className="btn btn-secondary btn-lg hero-btn-secondary">
                Watch Demo <ChevronRight size={18} />
              </a>
            </div>
            <div className="hero-stats">
              {stats.map(s => (
                <div key={s.label} className="hero-stat">
                  <span className="hero-stat-value">{s.value}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">The Problem</span>
            <h2 className="text-3xl font-bold">Recovery Agencies Are Still Operating in the Dark Ages</h2>
            <p className="text-lg text-muted" style={{ maxWidth: 600, margin: '0 auto' }}>
              Most agencies rely on outdated methods that cost millions in unrecovered loans.
            </p>
          </div>
          <div className="problems-grid">
            {problems.map((p, i) => (
              <div key={i} className="problem-item">
                <X size={20} className="problem-x" />
                <span>{p}</span>
              </div>
            ))}
          </div>
          <div className="solution-arrow">
            <ArrowRight size={32} />
          </div>
          <div className="solution-box">
            <CheckCircle2 size={28} className="text-success" />
            <div>
              <h3 className="text-xl font-bold">RecoverEase solves all of this — in one platform.</h3>
              <p className="text-muted">Purpose-built for Indian recovery operations with RBI-compliant workflows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2 className="text-3xl font-bold">Everything You Need to Maximize Recovery</h2>
            <p className="text-lg text-muted" style={{ maxWidth: 600, margin: '0 auto' }}>
              From case assignment to payment collection — streamline your entire recovery workflow.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon" style={{ background: `${f.color}12`, color: f.color }}>{f.icon}</div>
                <h3 className="text-base font-semibold" style={{ marginBottom: '0.5rem' }}>{f.title}</h3>
                <p className="text-sm text-muted" style={{ lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{ padding: '6rem 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-badge">How It Works</span>
            <h2 className="text-3xl font-bold">Get Started in 3 Simple Steps</h2>
          </div>
          <div className="steps-grid">
            {[
              { num: '01', title: 'Upload Cases', desc: 'Import your loan recovery cases in bulk via CSV or add them manually.' },
              { num: '02', title: 'Assign & Track', desc: 'Assign cases to field agents, track their progress and location in real-time.' },
              { num: '03', title: 'Recover & Report', desc: 'Record payments, generate reports, and maximize your recovery rate with AI insights.' },
            ].map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-number">{step.num}</div>
                <h3 className="text-lg font-semibold" style={{ margin: '1rem 0 0.5rem' }}>{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Pricing</span>
            <h2 className="text-3xl font-bold">Plans That Scale With Your Agency</h2>
            <p className="text-lg text-muted" style={{ maxWidth: 500, margin: '0 auto' }}>
              Start free, upgrade when you're ready. No hidden fees.
            </p>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan, i) => (
              <div key={i} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="text-sm text-muted" style={{ marginTop: '0.25rem' }}>{plan.description}</p>
                <div className="pricing-amount">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-muted">{plan.period}</span>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((f, j) => (
                    <li key={j}><CheckCircle2 size={16} className="text-success" />{f}</li>
                  ))}
                </ul>
                <Link to="/dashboard" className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} w-full btn-lg`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white" style={{ marginBottom: '1rem' }}>
            Ready to Transform Your Recovery Operations?
          </h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 600, margin: '0 auto 2rem' }}>
            Join 50+ leading recovery agencies that are recovering more with RecoverEase.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/login" className="btn btn-lg" style={{ background: 'white', color: 'var(--primary-700)', fontWeight: 700 }}>
              Start Free Trial <ArrowRight size={18} />
            </Link>
            <a href="#contact" className="btn btn-lg" style={{ border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="landing-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                <div className="logo-icon"><Shield size={20} /></div>
                <span className="logo-text">RecoverEase</span>
              </div>
              <p className="text-sm text-muted" style={{ maxWidth: 280, lineHeight: 1.6 }}>
                India's leading SaaS platform for bank recovery agency management. RBI-compliant, AI-powered.
              </p>
              <div className="footer-contact">
                <div className="flex items-center gap-2 text-sm text-muted"><Phone size={14} /> +91 1800 123 4567</div>
                <div className="flex items-center gap-2 text-sm text-muted"><Mail size={14} /> hello@recovease.in</div>
                <div className="flex items-center gap-2 text-sm text-muted"><Globe size={14} /> www.recovease.in</div>
              </div>
            </div>
            <div>
              <h4 className="footer-heading">Product</h4>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#">API Documentation</a></li>
                <li><a href="#">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Legal</h4>
              <ul className="footer-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
                <li><a href="#">GDPR</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="text-sm text-muted">© 2024 RecoverEase Technologies Pvt. Ltd. All rights reserved.</p>
            <p className="text-sm text-muted">Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
