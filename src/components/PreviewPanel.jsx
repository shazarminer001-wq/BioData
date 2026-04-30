import { useRef, useState, useCallback, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { TEMPLATES } from '../templates';
import { exportToPDF } from '../utils/pdfExport';
import toast from 'react-hot-toast';

export default function PreviewPanel() {
  const { data } = useData();
  const previewRef = useRef();
  const [zoom, setZoom] = useState(0.75);
  const [exporting, setExporting] = useState(false);

  const tpl = TEMPLATES[data.selectedTemplate] || TEMPLATES[0];
  const Comp = tpl.component;

  const [currency, setCurrency] = useState('INR');
  const [downloadsLeft, setDownloadsLeft] = useState(0);
  const isUnlocked = downloadsLeft > 0;

  const handleAutoFit = useCallback(() => {
    const screenWidth = window.innerWidth;
    if (screenWidth < 900) {
      const targetWidth = screenWidth - 30; 
      const fitZoom = targetWidth / 793;
      setZoom(Math.min(fitZoom, 0.9));
    } else {
      setZoom(0.75);
    }
  }, []);

  useEffect(() => {
    handleAutoFit();
    window.addEventListener('resize', handleAutoFit);
    return () => window.removeEventListener('resize', handleAutoFit);
  }, [handleAutoFit]);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(d => {
        if (d.country_code && d.country_code !== 'IN') setCurrency('USD');
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem(`downloads_left_${tpl.id}`);
    if (stored) {
      setDownloadsLeft(parseInt(stored, 10));
    } else {
      setDownloadsLeft(0);
    }
  }, [tpl.id]);

  const triggerExport = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    const toastId = toast.loading('Generating PDF…');
    try {
      await exportToPDF(previewRef.current, `${data.fullName || 'biodata'}.pdf`);
      toast.success('PDF downloaded successfully!', { id: toastId });
      if (downloadsLeft > 0) {
        const newCount = downloadsLeft - 1;
        localStorage.setItem(`downloads_left_${tpl.id}`, newCount.toString());
        setDownloadsLeft(newCount);
      }
    } catch (e) {
      console.error(e);
      toast.error('Export failed. Please try again.', { id: toastId });
    } finally {
      setExporting(false);
    }
  };

  const handleExport = async () => {
    if (isUnlocked) return triggerExport();
    const toastId = toast.loading('Initializing Secure Checkout...');
    try {
      const res = await fetch('https://biodata-9uny.onrender.com/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currency })
      });
      const order = await res.json();
      if (order.error) throw new Error(order.error);
      toast.dismiss(toastId);

      const options = {
        key: 'rzp_live_SjjjZVpzNUZe0j', 
        amount: order.amount,
        currency: order.currency,
        name: 'BioData Pro',
        description: `Premium Template: ${tpl.name}`,
        order_id: order.orderId,
        config: {
          display: {
            blocks: {
              upi: {
                name: 'Pay with UPI (GPay, PhonePe, Paytm)',
                instruments: [
                  { method: 'upi' }
                ]
              },
              other: {
                name: 'Other Options',
                instruments: [
                  { method: 'card' },
                  { method: 'netbanking' },
                  { method: 'wallet' }
                ]
              }
            },
            sequence: ['block.upi', 'block.other'],
            preferences: {
              show_default_blocks: false
            }
          }
        },
        handler: function () {
          toast.success('Payment Successful! Generating PDF...');
          localStorage.setItem(`downloads_left_${tpl.id}`, '5');
          setDownloadsLeft(5);
          triggerExport();
        },
        prefill: {
          name: data.fullName || '',
          contact: data.mobile || ''
        },
        theme: { color: '#7c5cfc' }
      };
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => toast.error('Payment failed or cancelled.'));
      rzp.open();
    } catch (err) {
      toast.error(err.message || 'Payment server error.', { id: toastId });
      console.error('Payment Error:', err);
    }
  };

  const zoomIn  = () => setZoom(z => Math.min(z + 0.1, 1.5));
  const zoomOut = () => setZoom(z => Math.max(z - 0.1, 0.1));
  const fitPage = () => handleAutoFit();

  const ActionButton = ({ mobile = false }) => (
    <button
      className={`btn btn-success ${mobile ? 'btn-block' : ''}`}
      onClick={handleExport}
      disabled={exporting}
      style={mobile ? { padding: '14px', fontSize: '15px', fontWeight: 'bold' } : { fontSize: '14px', padding: '10px 18px', fontWeight: 'bold' }}
    >
      {exporting ? (
        '⏳ Exporting...'
      ) : isUnlocked ? (
        <>⬇ Download PDF ({downloadsLeft} left)</>
      ) : (
        <>🔒 Pay {currency === 'INR' ? '₹10' : '$0.50'} to Download</>
      )}
    </button>
  );

  return (
    <div className="preview-panel">
      {/* Header */}
      <div className="preview-panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 13 }}>👁 Preview</span>
          <span className="badge badge-purple" style={{ fontSize: 10 }}>{tpl.name}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="zoom-controls">
            <button className="btn btn-ghost btn-icon" onClick={zoomOut} style={{ padding: '4px 6px' }}>−</button>
            <span className="zoom-val" style={{ minWidth: 35 }}>{Math.round(zoom * 100)}%</span>
            <button className="btn btn-ghost btn-icon" onClick={zoomIn} style={{ padding: '4px 6px' }}>+</button>
            <button className="btn btn-ghost btn-sm" onClick={fitPage} style={{ fontSize: 10, padding: '4px 6px' }}>Fit</button>
          </div>
          <div className="mobile-hide">
            <ActionButton />
          </div>
        </div>
      </div>

      {/* Preview body */}
      <div className="preview-panel-body">
        <div
          className="preview-scale-wrapper"
          style={{ transform: `scale(${zoom})` }}
        >
          <div className="a4-shadow" ref={previewRef} id="bio-preview" style={{ position: 'relative' }}>
            <Comp data={data} />
            {!isUnlocked && (
              <div className="watermark-overlay">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="watermark-text">PREVIEW - PAY TO UNLOCK</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Footer */}
      <div className="preview-mobile-footer">
        <ActionButton mobile={true} />
      </div>
    </div>
  );
}
