import React from 'react';
import { A4 } from './shared';

export default function T08_ElegantIvory({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, backgroundColor: '#fffcf8', color: '#433422', padding: '30px 50px', display: 'flex', flexDirection: 'column', fontFamily: "'EB Garamond', serif" },
    header: { textAlign: 'center', borderBottom: '2px solid #d4c3b0', paddingBottom: '12px', marginBottom: '12px', flexShrink: 0 },
    name: { fontSize: '36px', fontWeight: 'bold', margin: '0 0 5px 0', textTransform: 'uppercase', letterSpacing: '3px', color: '#2d2419' },
    profession: { fontSize: '18px', fontStyle: 'italic', color: '#8a7b6a', margin: 0 },
    body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' },
    photoBox: { width: '110px', height: '140px', margin: '0 auto 12px', border: '1px solid #d4c3b0', padding: '4px', backgroundColor: '#fff', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    section: { display: 'flex', flexDirection: 'column' },
    sectionTitle: { fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '3px', textAlign: 'center', marginBottom: '10px', color: '#8a7b6a', borderBottom: '1px double #d4c3b0', paddingBottom: '5px' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
    item: { display: 'flex', borderBottom: '1px solid #f1ece6', paddingBottom: '6px' },
    label: { width: '145px', fontWeight: 'bold', color: '#8a7b6a', fontSize: '14px' },
    value: { flex: 1, fontSize: '15px', color: '#2d2419' }
  };

  const Row = ({ label, value, full = false }) => value ? (
    <div style={{ ...styles.item, gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>: {value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.name}>{data.fullName || 'YOUR NAME'}</h1>
        <p style={styles.profession}>{data.occupation || 'Professional'}</p>
      </div>

      <div style={styles.body}>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}

        {hasPersonal && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Identity Profile</div>
            <div style={styles.grid}>
              <Row label="Date of Birth" value={data.dateOfBirth} />
              <Row label="Current Age" value={data.age} />
              <Row label="Birth Place" value={data.placeOfBirth} />
              <Row label="Physical Stats" value={`${data.height || ''} | ${data.bloodGroup || ''}`.trim().replace(/^\| | \|$/g, '')} />
              <Row label="Marital Status" value={data.maritalStatus} />
            </div>
          </div>
        )}

        {hasCareer && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Career & Education</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Row label="Education" value={data.education} full />
              <Row label="Specialization" value={data.additionalQualification} full />
              <div style={styles.grid}>
                <Row label="Role" value={data.occupation} />
                <Row label="Company" value={data.company} />
                <Row label="Monthly Income" value={data.monthlyIncome} />
              </div>
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family History</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Row label="Father Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <Row label="Mother Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <div style={styles.grid}>
                <Row label="Grandfather" value={data.grandfatherName} />
                <Row label="Native Place" value={data.nativePlace} />
                <div style={{ gridColumn: '1 / -1' }}><Row label="Siblings" value={siblingsText} full /></div>
              </div>
            </div>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Contact & Others</div>
            <div style={styles.grid}>
              <Row label="Primary Mobile" value={data.mobile} />
              <Row label="Alt Mobile" value={data.alternateMobile} />
              <Row label="Email ID" value={data.email} full />
              <Row label="Location" value={`${data.city || ''}, ${data.state || ''} ${data.pincode || ''}`.trim()} full />
              <Row label="Languages" value={data.languages} />
              <Row label="Hobbies" value={data.hobbies} />
            </div>
          </div>
        )}

        {data.aboutMe && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>About Me</div>
            <p style={{ fontSize: '14px', lineHeight: '1.6', textAlign: 'center', margin: 0, color: '#2d2419' }}>{data.aboutMe}</p>
          </div>
        )}
      </div>
    </div>
  );
}