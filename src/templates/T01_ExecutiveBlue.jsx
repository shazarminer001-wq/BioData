import React from 'react';
import { A4 } from './shared';

export default function T01_ExecutiveBlue({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif", backgroundColor: '#111827', color: '#f9fafb' },
    header: { backgroundColor: '#1e3a8a', color: '#ffffff', padding: '40px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 },
    headerText: { flex: 1 },
    name: { fontSize: '32px', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', margin: '0 0 10px 0' },
    profession: { fontSize: '18px', fontWeight: '500', color: '#93c5fd', margin: 0, letterSpacing: '3px', textTransform: 'uppercase' },
    photoBox: { width: '110px', height: '140px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden', border: '4px solid #ffffff', marginLeft: '30px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    body: { padding: '30px 50px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '25px' },
    section: { display: 'flex', flexDirection: 'column', gap: '10px' },
    sectionTitle: { fontSize: '16px', fontWeight: '800', color: '#38bdf8', borderBottom: '1px solid #334155', paddingBottom: '6px', textTransform: 'uppercase', letterSpacing: '1.5px' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '10px', columnGap: '30px' },
    row: { display: 'flex', fontSize: '15px', lineHeight: '1.5' },
    label: { width: '140px', fontWeight: '700', color: '#9ca3af' },
    value: { flex: 1, color: '#ffffff', fontWeight: '500' },
    fullRow: { gridColumn: '1 / -1', display: 'flex', fontSize: '15px', lineHeight: '1.5' },
  };

  const Row = ({ label, value }) => value ? (
    <div style={styles.row}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>: {value}</span>
    </div>
  ) : null;

  const FullRow = ({ label, value }) => value ? (
    <div style={styles.fullRow}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>: {value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerText}>
          <h1 style={styles.name}>{data.fullName || 'FULL NAME'}</h1>
          <p style={styles.profession}>{data.occupation || 'PROFESSION'}</p>
        </div>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}
      </div>

      <div style={styles.body}>
        {hasPersonal && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Personal Profile</div>
            <div style={styles.grid}>
              <Row label="Date of Birth" value={data.dateOfBirth} />
              <Row label="Age" value={data.age} />
              <Row label="Birth Place" value={data.placeOfBirth} />
              <Row label="Height" value={data.height} />
              <Row label="Blood Group" value={data.bloodGroup} />
              <Row label="Marital Status" value={data.maritalStatus} />
            </div>
          </div>
        )}

        {hasCareer && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Education & Career</div>
            <div style={styles.grid}>
              <FullRow label="Education" value={data.education} />
              <FullRow label="Specialization" value={data.additionalQualification} />
              <Row label="Occupation" value={data.occupation} />
              <Row label="Company" value={data.company} />
              <Row label="Monthly Income" value={data.monthlyIncome} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family Details</div>
            <div style={styles.grid}>
              <FullRow label="Father's Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} />
              <FullRow label="Mother's Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} />
              <Row label="Grandfather" value={data.grandfatherName} />
              <Row label="Native Place" value={data.nativePlace} />
              <FullRow label="Siblings Info" value={siblingsText} />
            </div>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Contact & Extras</div>
            <div style={styles.grid}>
              <Row label="Mobile" value={data.mobile} />
              <Row label="Alt. Mobile" value={data.alternateMobile} />
              <FullRow label="Email Address" value={data.email} />
              <FullRow label="Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} />
              <Row label="Languages" value={data.languages} />
              <Row label="Hobbies" value={data.hobbies} />
            </div>
          </div>
        )}

        {data.aboutMe && (
          <div style={{ ...styles.section, marginTop: '25px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '15px' }}>
            <div style={styles.sectionTitle}>About Me</div>
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#ffffff', margin: 0 }}>{data.aboutMe}</p>
          </div>
        )}
      </div>
    </div>
  );
}