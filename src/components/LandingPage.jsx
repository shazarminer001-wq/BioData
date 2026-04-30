import { useRef } from 'react';
import { useData } from '../context/DataContext';
import { TEMPLATES } from '../templates';
import { exportToPDF } from '../utils/pdfExport';
import toast from 'react-hot-toast';

const FEATURES = [
  { icon: '🎨', title: '22 Premium Templates', desc: 'Professionally designed A4 bio-data templates for every taste — traditional to modern.', color: '#7c5cfc' },
  { icon: '⚡', title: 'Live Preview', desc: 'See every change reflected instantly in real-time. No refresh needed.', color: '#e040fb' },
  { icon: '📄', title: 'Perfect PDF Export', desc: 'Export pixel-perfect A4 PDFs optimised for print and digital sharing.', color: '#00d4aa' },
  { icon: '📸', title: 'Photo Upload', desc: 'Add your photo and it is beautifully placed in the selected template.', color: '#f5c842' },
  { icon: '🔒', title: '100% Private', desc: 'All data stays in your browser. Nothing is sent to any server.', color: '#22c55e' },
  { icon: '✏️', title: 'Fully Editable', desc: 'Every field is editable. Customize all 30+ fields to your needs.', color: '#f97316' },
];

export default function LandingPage({ onStart }) {
  const { data, updateField } = useData();
  const fileRef = useRef();

  const handleQuickExport = async () => {
    const el = document.getElementById('quick-preview-hidden');
    if (!el) return;
    toast.loading('Generating PDF…');
    try {
      await exportToPDF(el, 'biodata-sample.pdf');
      toast.dismiss(); toast.success('PDF downloaded!');
    } catch {
      toast.dismiss(); toast.error('Export failed. Please try inside the app.');
    }
  };

  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <div className="logo-icon">✦</div>
          <span className="gradient-text">BioData Pro</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="badge badge-gold">✦ Free Forever</span>
          <button className="btn btn-primary" onClick={onStart}>Start Building →</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero animate-fadeUp">
        <div className="hero-badge">
          <span>✦</span> 22 Premium Templates · PDF Export · 100% Private
        </div>
        <h1 className="hero-title">
          Create Your Perfect<br />
          <span className="gradient-text">Matrimonial Bio Data</span>
        </h1>
        <p className="hero-sub">
          The most beautiful, feature-rich bio data generator on the web.
          Fill your details once, pick a stunning template, and download a flawless A4 PDF in seconds.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary btn-lg animate-glow" onClick={onStart}>
            ✦ Create My Bio Data — Free
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById('templates-section').scrollIntoView({ behavior:'smooth' })}>
            👁 View Templates
          </button>
        </div>
        <div className="hero-stats">
          {[['22', 'Templates'],['30+', 'Form Fields'],['100%', 'Free & Private'],['A4', 'Print Ready']].map(([n,l]) => (
            <div className="stat-item" key={l}>
              <span className="stat-num gradient-text">{n}</span>
              <span className="stat-label">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Template Grid */}
      <section className="landing-templates" id="templates-section">
        <h2>22 <span className="gradient-text">Premium Templates</span></h2>
        <p>From traditional to modern — every template is pixel-perfect and print-ready.</p>
        <div className="tpl-preview-grid">
          {TEMPLATES.map((tpl, i) => (
            <div
              key={tpl.id}
              className="tpl-preview-card animate-fadeUp"
              style={{ animationDelay: `${i * 0.04}s`, background: tpl.previewBg || '#fff' }}
              onClick={onStart}
            >
              <TplMiniPreview tpl={tpl} />
              <span className="tpl-preview-badge">#{i + 1}</span>
              <div className="tpl-preview-name">{tpl.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2>Everything You <span className="gradient-text">Need</span></h2>
        <div className="features-grid">
          {FEATURES.map(f => (
            <div className="feature-card animate-fadeUp" key={f.title}>
              <div className="feature-icon" style={{ background: f.color + '20', color: f.color }}>{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-primary btn-lg" onClick={onStart} style={{ marginTop: 16 }}>
          ✦ Start for Free — No Signup Required
        </button>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 48px', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
        © 2025 BioData Pro · Built with ❤️ · 100% Free · No data stored
      </footer>
    </div>
  );
}

function TplMiniPreview({ tpl }) {
  const sampleData = {
    fullName: 'Priya Sharma', age: '26', height: "5'4\"", education: 'M.Sc. Computer Science',
    occupation: 'Software Engineer', religion: 'Hindu', caste: 'Brahmin',
    fatherName: 'Rajesh Sharma', motherName: 'Sunita Sharma',
    city: 'Pune', mobile: '+91 98765 43210', photo: null,
  };
  const Comp = tpl.component;
  return (
    <div style={{ width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: 'scale(0.38)', transformOrigin: 'top center', width: '793px', height: '1122px', pointerEvents: 'none' }}>
        <Comp data={sampleData} />
      </div>
    </div>
  );
}
