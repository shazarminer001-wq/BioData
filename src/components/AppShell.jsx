import { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import toast from 'react-hot-toast';
import FormPanel from './FormPanel';
import TemplatePanel from './TemplatePanel';
import PreviewPanel from './PreviewPanel';
import { TEMPLATES } from '../templates';

export default function AppShell({ onBack }) {
  const { data } = useData();
  const [activeTab, setActiveTab] = useState('form'); // 'form', 'templates', 'preview'
  const tpl = TEMPLATES[data.selectedTemplate] || TEMPLATES[0];

  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    
    const handleKeyDown = (e) => {
      if (
        e.key === 'PrintScreen' || 
        (e.ctrlKey && (e.key === 'p' || e.key === 's' || e.key === 'c')) ||
        (e.metaKey && (e.key === 'p' || e.key === 's' || e.key === 'c' || e.key === 'Shift'))
      ) {
        e.preventDefault();
        toast.error('Screenshots and copying are disabled. Please download the PDF.');
        navigator.clipboard.writeText('Screenshots are disabled for premium templates.');
      }
    };

    const handleBlur = () => document.body.classList.add('secure-blur');
    const handleFocus = () => document.body.classList.remove('secure-blur');

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="app-header-left">
          <button className="btn btn-ghost btn-sm" onClick={onBack} style={{ fontSize: 18, padding: '4px 8px' }}>←</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="logo-icon-sm">✦</div>
            <span className="logo-text-sm">BioData Pro</span>
          </div>
        </div>
        <div className="app-header-right">
          <div className="mobile-hide" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Template:</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>{tpl.name}</span>
          </div>
          <span className="badge badge-gold">✦ {TEMPLATES.length} Templates</span>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="mobile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`} 
          onClick={() => setActiveTab('form')}
        >
          📝 Form
        </button>
        <button 
          className={`tab-btn ${activeTab === 'templates' ? 'active' : ''}`} 
          onClick={() => setActiveTab('templates')}
        >
          🎨 Designs
        </button>
        <button 
          className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`} 
          onClick={() => setActiveTab('preview')}
        >
          👁️ Preview
        </button>
      </div>

      {/* Body: Stacks on Desktop, Tabbed on Mobile */}
      <main className={`app-body mobile-active-${activeTab}`}>
        <FormPanel />
        <TemplatePanel />
        <PreviewPanel />
      </main>
    </div>
  );
}
