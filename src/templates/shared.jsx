/* Shared A4 wrapper style used by all templates */
export const A4 = {
  width: '793px', height: '1122px', position: 'relative',
  fontFamily: "'Times New Roman', Georgia, serif",
  boxSizing: 'border-box', overflow: 'hidden',
  textRendering: 'geometricPrecision', fontVariantLigatures: 'none',
};

export const Row = ({ label, value, color = '#1a1a2e' }) => (
  value ? (
    <tr>
      <td style={{ padding: '5px 12px 5px 0', fontWeight: 700, color, fontSize: 13, whiteSpace: 'nowrap', verticalAlign: 'top', width: '42%' }}>{label}</td>
      <td style={{ padding: '5px 0', color: '#333', fontSize: 13, verticalAlign: 'top' }}>: {value}</td>
    </tr>
  ) : null
);

export const Divider = ({ color = '#ccc', margin = '10px 0' }) => (
  <div style={{ height: 1, background: color, margin }} />
);

export const PhotoBox = ({ photo, width = 110, height = 130, borderColor = '#999', borderRadius = 4 }) => (
  <div style={{
    width, height, borderRadius, border: `2px solid ${borderColor}`,
    overflow: 'hidden', flexShrink: 0, background: '#f0f0f0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {photo
      ? <img src={photo} alt="profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      : <span style={{ fontSize: 36, color: '#bbb' }}>👤</span>
    }
  </div>
);
