import React from 'react';
import { A4 } from './shared';

export default function T09_ArchitecturalGrid({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', backgroundColor: '#ffffff', color: '#000000', padding: '0', fontFamily: "'Outfit', sans-serif" },
    leftCol: { width: '80px', backgroundColor: '#000000', color: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 0', flexShrink: 0 },
    verticalText: { writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '40px', fontWeight: '900', letterSpacing: '8px', opacity: 0.15 },
    main: { flex: 1, padding: '35px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '4px solid #000000', paddingBottom: '15px', flexShrink: 0 },
    name: { fontSize: '32px', fontWeight: '900', margin: 0, textTransform: 'uppercase', letterSpacing: '-1px' },
    profession: { fontSize: '18px', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '2px' },
    photoBox: { width: '110px', height: '140px', backgroundColor: '#000', padding: '6px', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' },
    section: { display: 'flex', flexDirection: 'column', gap: '10px' },
    sectionTitle: { fontSize: '14px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', borderLeft: '5px solid #000', paddingLeft: '12px' },
    row: { display: 'flex', flexDirection: 'column', gap: '4px' },
    label: { fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', opacity: 0.3, letterSpacing: '1px' },
    value: { fontSize: '15px', fontWeight: '700' },
    footer: { marginTop: 'auto', borderTop: '2px solid #eee', paddingTop: '15px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', flexShrink: 0 }
  };

  const Item = ({ label, value, full = false }) => value ? (
    <div style={{ ...styles.row, gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.leftCol}>
        <div style={styles.verticalText}>BIODATA</div>
      </div>
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.name}>{data.fullName || 'YOUR NAME'}</h1>
            <p style={styles.profession}>{data.occupation || 'PROFESSIONAL'}</p>
          </div>
          {data.photo && (
            <div style={styles.photoBox}>
              <img src={data.photo} alt="Profile" style={styles.photo} />
            </div>
          )}
        </div>

        <div style={styles.grid}>
          {hasPersonal && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}>Identity Profile</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="Date of Birth" value={data.dateOfBirth} />
                <Item label="Current Age" value={data.age} />
                <Item label="Birth Place" value={data.placeOfBirth} />
                <Item label="Height" value={data.height} />
                <Item label="Blood Type" value={data.bloodGroup} />
                <Item label="Marital Status" value={data.maritalStatus} />
              </div>
            </div>
          )}

          {hasCareer && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}>Career Assets</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="Education" value={data.education} />
                <Item label="Specialization" value={data.additionalQualification} />
                <Item label="Current Role" value={data.occupation} />
                <Item label="Organization" value={data.company} />
                <Item label="Income" value={data.monthlyIncome} />
              </div>
            </div>
          )}
        </div>

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family Roots</div>
            <div style={styles.grid}>
              <Item label="Father Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <Item label="Mother Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <Item label="Grandfather" value={data.grandfatherName} />
              <Item label="Native Place" value={data.nativePlace} />
              <Item label="Siblings" value={siblingsText} full />
            </div>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Extras & Bio</div>
            <div style={styles.grid}>
              <Item label="Languages" value={data.languages} />
              <Item label="Hobbies" value={data.hobbies} />
              <Item label="Full Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} full />
            </div>
            {data.aboutMe && <p style={{ fontSize: '15px', lineHeight: '1.7', fontWeight: '600', margin: '10px 0 0 0', backgroundColor: '#f9f9f9', padding: '15px', borderLeft: '6px solid #000' }}>{data.aboutMe}</p>}
          </div>
        )}

        <div style={styles.footer}>
          <Item label="Mobile" value={data.mobile} />
          <Item label="Alt Mobile" value={data.alternateMobile} />
          <Item label="Email ID" value={data.email} />
          <Item label="City" value={data.city} />
        </div>
      </div>
    </div>
  );
}