import React from 'react';
import { A4 } from './shared';

export default function T05_PremiumGold({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', flexDirection: 'column', backgroundColor: '#fffcf5', color: '#1a1a1a' },
    topBar: { height: '15px', backgroundColor: '#854d0e', flexShrink: 0 },
    header: { padding: '40px 60px', borderBottom: '2px solid #854d0e', textAlign: 'center', flexShrink: 0 },
    name: { fontSize: '34px', fontWeight: '900', color: '#854d0e', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '4px' },
    profession: { fontSize: '18px', color: '#a16207', margin: 0, letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '600' },
    body: { padding: '40px 60px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '30px' },
    photoBox: { width: '110px', height: '140px', border: '3px solid #854d0e', padding: '4px', margin: '0 auto 20px', backgroundColor: '#fff', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    section: { display: 'flex', flexDirection: 'column' },
    sectionTitle: { fontSize: '18px', fontWeight: '900', color: '#854d0e', borderBottom: '1px solid #854d0e', paddingBottom: '6px', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '2px' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '12px', columnGap: '35px' },
    row: { display: 'flex', fontSize: '15px', borderBottom: '1px solid rgba(133, 77, 14, 0.1)', paddingBottom: '6px' },
    label: { width: '140px', fontWeight: '800', color: '#854d0e', textTransform: 'uppercase', fontSize: '13px' },
    value: { flex: 1, color: '#262626', fontWeight: '600' },
    footer: { padding: '25px 60px', borderTop: '2px solid #854d0e', display: 'flex', justifyContent: 'center', gap: '40px', fontSize: '14px', fontWeight: '800', color: '#854d0e', textTransform: 'uppercase', flexShrink: 0 }
  };

  const Item = ({ label, value, full = false }) => value ? (
    <div style={{ ...styles.row, gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>: {value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.topBar}></div>
      <div style={styles.header}>
        <h1 style={styles.name}>{data.fullName || 'YOUR NAME'}</h1>
        <p style={styles.profession}>{data.occupation || 'PROFESSIONAL'}</p>
      </div>

      <div style={styles.body}>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}

        {hasPersonal && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Personal Attributes</div>
            <div style={styles.grid}>
              <Item label="Date of Birth" value={data.dateOfBirth} />
              <Item label="Current Age" value={data.age} />
              <Item label="Birth Place" value={data.placeOfBirth} />
              <Item label="Height" value={data.height} />
              <Item label="Blood Group" value={data.bloodGroup} />
              <Item label="Marital Status" value={data.maritalStatus} />
            </div>
          </div>
        )}

        {hasCareer && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Career & Education</div>
            <div style={styles.grid}>
              <Item label="Qualification" value={data.education} full />
              <Item label="Specialization" value={data.additionalQualification} full />
              <Item label="Current Role" value={data.occupation} />
              <Item label="Organization" value={data.company} />
              <Item label="Income" value={data.monthlyIncome} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family Profile</div>
            <div style={styles.grid}>
              <Item label="Father Name" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <Item label="Mother Name" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <Item label="Grandfather" value={data.grandfatherName} />
              <Item label="Native Place" value={data.nativePlace} />
              <Item label="Siblings Info" value={siblingsText} full />
            </div>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Contact & Extras</div>
            <div style={styles.grid}>
              <Item label="Languages" value={data.languages} />
              <Item label="Hobbies" value={data.hobbies} />
              <Item label="Full Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} full />
            </div>
            {data.aboutMe && <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#262626', textAlign: 'center', margin: '10px 0 0 0', fontStyle: 'italic' }}>{data.aboutMe}</p>}
          </div>
        )}
      </div>

      <div style={styles.footer}>
        <span>{data.mobile}</span>
        <span>{data.alternateMobile}</span>
        <span>{data.email}</span>
      </div>
    </div>
  );
}