import React from 'react';
import { A4 } from './shared';

export default function T10_EmeraldLuxury({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', fontFamily: "'Playfair Display', serif", color: '#2b2b2b' },
    leftCol: { width: '300px', backgroundColor: '#064e3b', color: '#fdfbf7', padding: '40px 30px', display: 'flex', flexDirection: 'column', gap: '25px', flexShrink: 0 },
    rightCol: { flex: 1, backgroundColor: '#fdfbf7', padding: '40px 45px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '30px' },
    photoBox: { width: '110px', height: '140px', border: '3px solid #a7f3d0', padding: '5px', margin: '0 auto', backgroundColor: '#064e3b', boxShadow: '0 8px 25px rgba(0,0,0,0.2)', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    leftSection: { display: 'flex', flexDirection: 'column', gap: '12px' },
    leftTitle: { fontSize: '14px', fontWeight: 'bold', color: '#a7f3d0', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(167, 243, 208, 0.3)', paddingBottom: '8px' },
    leftRow: { display: 'flex', flexDirection: 'column', gap: '3px' },
    leftLabel: { fontSize: '13px', color: '#a7f3d0', textTransform: 'uppercase', opacity: 0.7 },
    leftValue: { fontSize: '15px', color: '#ffffff', fontWeight: '500' },
    header: { borderBottom: '2px solid #064e3b', paddingBottom: '15px', flexShrink: 0 },
    name: { fontSize: '34px', fontWeight: 'bold', margin: '0 0 5px 0', color: '#064e3b' },
    profession: { fontSize: '18px', fontStyle: 'italic', color: '#666666', margin: 0 },
    rightSection: { display: 'flex', flexDirection: 'column', gap: '15px' },
    rightTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: 'bold', color: '#064e3b', textTransform: 'uppercase', letterSpacing: '1.5px' },
    rightLine: { flex: 1, height: '1px', backgroundColor: '#064e3b', opacity: 0.2 },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '12px', columnGap: '25px' },
    row: { display: 'flex', flexDirection: 'column', gap: '3px' },
    label: { fontSize: '13px', fontWeight: 'bold', color: '#064e3b', textTransform: 'uppercase', opacity: 0.5 },
    value: { fontSize: '15px', color: '#2b2b2b', fontWeight: '600' },
    fullRow: { gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '3px' }
  };

  const LeftItem = ({ label, value }) => value ? (
    <div style={styles.leftRow}>
      <span style={styles.leftLabel}>{label}</span>
      <span style={styles.leftValue}>{value}</span>
    </div>
  ) : null;

  const RightItem = ({ label, value, full = false }) => value ? (
    <div style={full ? styles.fullRow : styles.row}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.leftCol}>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}

        {hasPersonal && (
          <div style={styles.leftSection}>
            <div style={styles.leftTitle}>Profile</div>
            <LeftItem label="DOB" value={data.dateOfBirth} />
            <LeftItem label="Age" value={data.age} />
            <LeftItem label="Birth Place" value={data.placeOfBirth} />
            <LeftItem label="Height" value={data.height} />
            <LeftItem label="Marital Status" value={data.maritalStatus} />
          </div>
        )}

        {hasContact && (
          <div style={styles.leftSection}>
            <div style={styles.leftTitle}>Communication</div>
            <LeftItem label="Mobile" value={data.mobile} />
            <LeftItem label="Alt. Mobile" value={data.alternateMobile} />
            <LeftItem label="Email" value={data.email} />
          </div>
        )}

        {(data.languages || data.hobbies || data.bloodGroup) && (
          <div style={styles.leftSection}>
            <div style={styles.leftTitle}>Others</div>
            <LeftItem label="Languages" value={data.languages} />
            <LeftItem label="Hobbies" value={data.hobbies} />
            <LeftItem label="Blood Group" value={data.bloodGroup} />
          </div>
        )}
      </div>

      <div style={styles.rightCol}>
        <div style={styles.header}>
          <h1 style={styles.name}>{data.fullName || 'FULL NAME'}</h1>
          <p style={styles.profession}>{data.occupation || 'PROFESSIONAL'}</p>
        </div>

        {hasCareer && (
          <div style={styles.rightSection}>
            <div style={styles.rightTitle}>Education & Profession <div style={styles.rightLine}></div></div>
            <div style={styles.grid}>
              <RightItem label="Qualification" value={data.education} full />
              <RightItem label="Specialization" value={data.additionalQualification} full />
              <RightItem label="Role" value={data.occupation} />
              <RightItem label="Company" value={data.company} />
              <RightItem label="Income" value={data.monthlyIncome} />
            </div>
          </div>
        )}

        {hasFamily && (
          <div style={styles.rightSection}>
            <div style={styles.rightTitle}>Family Background <div style={styles.rightLine}></div></div>
            <div style={styles.grid}>
              <RightItem label="Father's Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} full />
              <RightItem label="Mother's Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} full />
              <RightItem label="Grandfather" value={data.grandfatherName} />
              <RightItem label="Native Place" value={data.nativePlace} />
              <RightItem label="Siblings" value={siblingsText} full />
            </div>
          </div>
        )}

        <div style={styles.rightSection}>
          <div style={styles.rightTitle}>Address <div style={styles.rightLine}></div></div>
          <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#444', margin: 0 }}>
            {data.address} {data.city} {data.state} {data.pincode}
          </p>
        </div>

        {data.aboutMe && (
          <div style={{ ...styles.rightSection, marginTop: '25px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '15px' }}>
            <div style={styles.rightTitle}>About Me <div style={styles.rightLine}></div></div>
            <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#444', margin: 0, fontStyle: 'italic' }}>{data.aboutMe}</p>
          </div>
        )}
      </div>
    </div>
  );
}