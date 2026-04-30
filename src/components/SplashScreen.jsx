import { useEffect, useState } from 'react';

export default function SplashScreen({ onFinish }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Start fading out after 2.2s
    const fadeTimer = setTimeout(() => setFade(true), 2200);
    // Finish after 2.5s
    const finishTimer = setTimeout(onFinish, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`splash-container ${fade ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="splash-logo">✦</div>
        <h1 className="splash-title">BioData Pro</h1>
        <p className="splash-subtitle">Premium Bio-Data Generator</p>
      </div>
      
      <div className="splash-footer">
        <p>Created By Fazeel</p>
        <div className="splash-loader"></div>
      </div>
    </div>
  );
}
