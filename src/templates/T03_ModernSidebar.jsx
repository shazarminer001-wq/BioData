import React from 'react';
import { A4 } from './shared';

export default function T03_ModernSidebar({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', backgroundColor: '#f8fafc', fontFamily: "'Outfit', sans-serif" },
    sidebar: { width: '280px', backgroundColor: '#1e293b', color: '#ffffff', padding: '40px 25px', display: 'flex', flexDirection: 'column', gap: '25px', flexShrink: 0 },
    main: { flex: 1, padding: '40px 45px', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '25px' },
    photoBox: { width: '110px', height: '140px', borderRadius: '12px', overflow: 'hidden', border: '4px solid #334155', margin: '0 auto', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    sideTitle: { fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #334155', paddingBottom: '6px', color: '#94a3b8' },
    sideItem: { display: 'flex', flexDirection: 'column', gap: '3px' },
    sideLabel: { color: '#64748b', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase' },
    sideValue: { color: '#f8fafc', fontSize: '15px', fontWeight: '500' },
    header: { borderBottom: '3px solid #f1f5f9', paddingBottom: '15px', flexShrink: 0 },
    name: { fontSize: '32px', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', color: '#0f172a', margin: '0 0 5px 0' },
    profession: { fontSize: '18px', color: '#64748b', margin: 0, fontWeight: '600' },
    mainSection: { display: 'flex', flexDirection: 'column', gap: '12px' },
    mainTitle: { fontSize: '15px', fontWeight: '800', color: '#1e293b', textTransform: 'uppercase', letterSpacing: '1.5px', display: 'flex', alignItems: 'center', gap: '10px' },
    mainDot: { width: '8px', height: '8px', backgroundColor: '#3b82f6', borderRadius: '50%' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
    label: { fontWeight: '700', color: '#94a3b8', fontSize: '13px', textTransform: 'uppercase' },
    value: { color: '#1e293b', fontSize: '15px', fontWeight: '600' }
  };

  const SideItem = ({ label, value }) => value ? (
    <div style={styles.sideItem}>
      <div style={styles.sideLabel}>{label}</div>
      <div style={styles.sideValue}>{value}</div>
    </div>
  ) : null;

  const MainItem = ({ label, value, full = false }) => value ? (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', gridColumn: full ? '1 / -1' : 'auto' }}>
      <div style={styles.label}>{label}</div>
      <div style={styles.value}>{value}</div>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}
        
        {hasPersonal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={styles.sideTitle}>Bio Essentials</div>
            <SideItem label="Date of Birth" value={data.dateOfBirth} />
            <SideItem label="Age" value={data.age} />
            <SideItem label="Height" value={data.height} />
            <SideItem label="Blood Group" value={data.bloodGroup} />
            <SideItem label="Marital Status" value={data.maritalStatus} />
          </div>
        )}

        {hasContact && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={styles.sideTitle}>Contact Channels</div>
            <SideItem label="Mobile" value={data.mobile} />
            <SideItem label="Alt. Mobile" value={data.alternateMobile} />
            <SideItem label="Email" value={data.email} />
            <SideItem label="Current City" value={data.city} />
          </div>
        )}
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.name}>{data.fullName || 'YOUR NAME'}</h1>
          <p style={styles.profession}>{data.occupation || 'PROFESSIONAL'}</p>
        </div>

        {hasCareer && (
          <div style={styles.mainSection}>
            <div style={styles.mainTitle}><div style={styles.mainDot}></div> Education & Career</div>
            <div style={styles.grid}>
              <MainItem label="Qualification" value={data.education} full />
              <MainItem label="Specialization" value={data.additionalQualification} full />
              <MainItem label="Occupation" value={data.occupation} />
              <MainItem label="Organization" value={data.company} />
              <MainItem label="Income" value={data.monthlyIncome} />
              <MainItem label="Birth Place" value={data.placeOfBirth} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.mainSection}>
            <div style={styles.mainTitle}><div style={styles.mainDot}></div> Family Network</div>
            <div style={styles.grid}>
              <MainItem label="Father's Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <MainItem label="Mother's Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <MainItem label="Grandfather" value={data.grandfatherName} />
              <MainItem label="Native Place" value={data.nativePlace} />
              <MainItem label="Siblings" value={siblingsText} full />
            </div>
          </div>
        )}

        {(data.hobbies || data.languages || data.aboutMe) && (
          <div style={styles.mainSection}>
            <div style={styles.mainTitle}><div style={styles.mainDot}></div> Additional Info</div>
            <div style={styles.grid}>
              <MainItem label="Languages Known" value={data.languages} />
              <MainItem label="Hobbies" value={data.hobbies} />
              <MainItem label="Full Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} full />
            </div>
            {data.aboutMe && (
              <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#475569', margin: '10px 0 0 0', backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
                {data.aboutMe}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}