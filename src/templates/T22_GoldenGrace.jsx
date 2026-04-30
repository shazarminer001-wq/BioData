import React from 'react';
import { A4 } from './shared';

export default function T22_GoldenGrace({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasCareer = data.education || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblings;

  const s = {
    page: { 
      ...A4, 
      backgroundColor: '#000000', 
      color: '#ffffff', 
      fontFamily: "'Playfair Display', serif", 
      display: 'flex', 
      flexDirection: 'column', 
      overflow: 'hidden',
      position: 'relative'
    },
    // Decorative corner shapes
    cornerTop: {
      position: 'absolute', top: '-50px', left: '-50px', width: '250px', height: '250px',
      background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
      opacity: 0.3, borderRadius: '50%', filter: 'blur(40px)'
    },
    cornerBottom: {
      position: 'absolute', bottom: '-50px', right: '-50px', width: '300px', height: '300px',
      background: 'radial-gradient(circle, #d97706 0%, transparent 70%)',
      opacity: 0.3, borderRadius: '50%', filter: 'blur(50px)'
    },
    topIcon: {
      textAlign: 'center', padding: '15px 0', fontSize: '14px', color: '#fbbf24',
      letterSpacing: '2px', fontWeight: 'bold', textTransform: 'uppercase'
    },
    header: {
      display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0',
      zIndex: 1
    },
    photoRing: {
      width: '150px', height: '150px', borderRadius: '50%',
      border: '4px solid #fbbf24', padding: '5px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 0 20px rgba(251, 191, 36, 0.4)', backgroundColor: 'rgba(0,0,0,0.5)'
    },
    photo: {
      width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'
    },
    name: {
      fontSize: '36px', color: '#fbbf24', margin: '10px 0 5px',
      textAlign: 'center', fontWeight: '700', letterSpacing: '1px',
      fontFamily: "'Great Vibes', cursive, serif"
    },
    divider: {
      width: '80%', height: '1px', background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)',
      margin: '0 auto 15px'
    },
    body: {
      flex: 1, padding: '0 60px 30px', display: 'flex', flexDirection: 'column',
      gap: '12px', zIndex: 1
    },
    section: { marginBottom: '5px' },
    secTitle: {
      fontSize: '16px', color: '#fbbf24', fontWeight: 'bold', borderBottom: '1px solid rgba(251, 191, 36, 0.3)',
      paddingBottom: '4px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px'
    },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' },
    item: { display: 'flex', flexDirection: 'column', gap: '2px' },
    label: { fontSize: '13px', color: '#fbbf24', opacity: 0.8 },
    value: { fontSize: '15px', color: '#ffffff', fontWeight: '500' },
    fullItem: { gridColumn: '1 / span 2' },
    aboutMe: {
      fontSize: '15px', lineHeight: '1.6', fontStyle: 'italic', color: '#f3f4f6',
      textAlign: 'center', marginTop: '10px', padding: '15px',
      backgroundColor: 'rgba(251, 191, 36, 0.05)', borderRadius: '8px'
    }
  };

  const Item = ({ label, value, full = false }) => value ? (
    <div style={{ ...s.item, ...(full ? s.fullItem : {}) }}>
      <span style={s.label}>{label}</span>
      <span style={s.value}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.cornerTop} />
      <div style={s.cornerBottom} />
      
      <div style={s.topIcon}>|| Shree Ganeshay Namaha ||</div>
      
      <div style={s.header}>
        <div style={s.photoRing}>
          {data.photo ? (
            <img src={data.photo} alt="" style={s.photo} />
          ) : (
            <div style={{ ...s.photo, backgroundColor: '#1f2937', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#9ca3af' }}>Photo</span>
            </div>
          )}
        </div>
        <h1 style={s.name}>{data.fullName || 'YOUR NAME'}</h1>
        <div style={s.divider} />
      </div>

      <div style={s.body}>
        <div style={s.section}>
          <div style={s.grid}>
            <Item label="Date of Birth" value={data.dateOfBirth} />
            <Item label="Place of Birth" value={data.placeOfBirth} />
            <Item label="Height" value={data.height} />
            <Item label="Blood Group" value={data.bloodGroup} />
            <Item label="Marital Status" value={data.maritalStatus} />
            <Item label="Religion / Caste" value={data.religion && data.caste ? `${data.religion} (${data.caste})` : data.religion || data.caste} />
            <Item label="Full Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} full />
          </div>
        </div>

        {hasCareer && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Career & Education</h2>
            <div style={s.grid}>
              <Item label="Education" value={data.education} full />
              <Item label="Occupation" value={data.occupation} />
              <Item label="Monthly Income" value={data.monthlyIncome} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Family Details</h2>
            <div style={s.grid}>
              <Item label="Father's Name" value={data.fatherName ? `${data.fatherName} ${data.fatherOccupation ? `(${data.fatherOccupation})` : ''}` : ''} />
              <Item label="Mother's Name" value={data.motherName ? `${data.motherName} ${data.motherOccupation ? `(${data.motherOccupation})` : ''}` : ''} />
              <Item label="Grandfather" value={data.grandfatherName} />
              <Item label="Native Place" value={data.nativePlace} />
              <Item label="Siblings" value={siblings} full />
            </div>
          </div>
        )}

        {(data.languages || data.hobbies) && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Extras & Interests</h2>
            <div style={s.grid}>
              <Item label="Languages Known" value={data.languages} full />
              <Item label="Hobbies & Interests" value={data.hobbies} full />
            </div>
          </div>
        )}

        {data.aboutMe && (
          <div style={s.section}>
            <h2 style={s.secTitle}>About Me</h2>
            <p style={s.aboutMe}>{data.aboutMe}</p>
          </div>
        )}

        <div style={{ textAlign: 'center', borderTop: '1px solid rgba(251, 191, 36, 0.2)', paddingTop: '10px', marginTop: '5px' }}>
          <p style={{ ...s.value, color: '#fbbf24', fontSize: '14px' }}>
            Contact: {data.mobile} {data.email ? ` | ${data.email}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
