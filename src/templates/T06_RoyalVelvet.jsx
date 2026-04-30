import React from 'react';
import { A4 } from './shared';

export default function T06_RoyalVelvet({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', color: '#1c1917', border: '20px solid #450a0a', boxSizing: 'border-box' },
    header: { padding: '40px 30px', backgroundColor: '#450a0a', color: '#fef3c7', textAlign: 'center', flexShrink: 0 },
    name: { fontSize: '36px', fontWeight: 'bold', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '2px' },
    profession: { fontSize: '18px', color: '#fcd34d', margin: 0, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '3px' },
    body: { padding: '30px 50px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '25px' },
    photoBox: { width: '110px', height: '140px', border: '5px solid #450a0a', margin: '-90px auto 20px', backgroundColor: '#fff', position: 'relative', zIndex: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.2)', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    section: { display: 'flex', flexDirection: 'column', gap: '12px' },
    sectionTitle: { fontSize: '18px', fontWeight: '800', color: '#450a0a', borderBottom: '2px solid #450a0a', paddingBottom: '4px', textTransform: 'uppercase', textAlign: 'center', letterSpacing: '1px' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '12px', columnGap: '40px' },
    row: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e7e5e4', paddingBottom: '4px' },
    label: { fontWeight: '800', color: '#450a0a', fontSize: '13px', textTransform: 'uppercase' },
    value: { color: '#1c1917', fontSize: '15px', textAlign: 'right', fontWeight: '600' }
  };

  const Item = ({ label, value, full = false }) => value ? (
    <div style={{ ...styles.row, gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.name}>{data.fullName || 'FULL NAME'}</h1>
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
            <div style={styles.sectionTitle}>Identity Profile</div>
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
            <div style={styles.sectionTitle}>Career Assets</div>
            <div style={styles.grid}>
              <Item label="Education" value={data.education} full />
              <Item label="Specialization" value={data.additionalQualification} full />
              <Item label="Profession" value={data.occupation} />
              <Item label="At Company" value={data.company} />
              <Item label="Monthly Income" value={data.monthlyIncome} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family Roots</div>
            <div style={styles.grid}>
              <Item label="Father Name" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <Item label="Mother Name" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <Item label="Grandfather" value={data.grandfatherName} />
              <Item label="Native Place" value={data.nativePlace} />
              <Item label="Siblings" value={siblingsText} full />
            </div>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Contact & Info</div>
            <div style={styles.grid}>
              <Item label="Primary Mobile" value={data.mobile} />
              <Item label="Alt Mobile" value={data.alternateMobile} />
              <Item label="Email ID" value={data.email} full />
              <Item label="Full Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} full />
              <Item label="Languages" value={data.languages} />
              <Item label="Hobbies" value={data.hobbies} />
            </div>
          </div>
        )}

        {data.aboutMe && <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#1c1917', textAlign: 'center', margin: '5px 0 0 0', fontWeight: '500' }}>{data.aboutMe}</p>}
      </div>
    </div>
  );
}