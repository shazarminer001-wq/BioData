import React from 'react';
import { A4 } from './shared';

export default function T02_ClassicMonogram({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', color: '#000000', padding: '25px 45px' },
    header: { textAlign: 'center', marginBottom: '5px', flexShrink: 0, paddingTop: '5px' },
    monogram: { fontSize: '20px', fontWeight: 'bold', color: '#000000', border: '3px solid #000000', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' },
    name: { fontSize: '26px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '6px', margin: '0' },
    photoBox: { width: '110px', height: '140px', margin: '10px auto', border: '1px solid #000', padding: '4px', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '15px' },
    section: { display: 'flex', flexDirection: 'column' },
    sectionTitle: { fontSize: '15px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '3px', textAlign: 'center', margin: '0 0 8px 0', borderBottom: '1px solid #000', paddingBottom: '4px' },
    table: { width: '100%', borderCollapse: 'collapse' },
    tdLabel: { width: '35%', padding: '6px 0', fontWeight: '700', color: '#333', fontSize: '14px', verticalAlign: 'top' },
    tdValue: { width: '65%', padding: '6px 0', color: '#000', fontSize: '15px', verticalAlign: 'top' }
  };

  const Row = ({ label, value }) => value ? (
    <tr>
      <td style={styles.tdLabel}>{label}</td>
      <td style={styles.tdValue}>: {value}</td>
    </tr>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.name}>{data.fullName || 'YOUR NAME'}</h1>
      </div>

      {data.photo && (
        <div style={styles.photoBox}>
          <img src={data.photo} alt="Profile" style={styles.photo} />
        </div>
      )}

      <div style={styles.body}>
        {hasPersonal && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Personal Details</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Birth Date & Age" value={`${data.dateOfBirth || ''} (${data.age || 'N/A'} Yrs)`} />
                <Row label="Place of Birth" value={data.placeOfBirth} />
                <Row label="Physical Stats" value={`${data.height || ''} | ${data.bloodGroup || ''}`.trim().replace(/^\| | \|$/g, '')} />
                <Row label="Marital Status" value={data.maritalStatus} />
              </tbody>
            </table>
          </div>
        )}

        {hasCareer && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Career & Education</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Qualification" value={data.education} />
                <Row label="Specialization" value={data.additionalQualification} />
                <Row label="Occupation" value={data.occupation} />
                <Row label="At Company" value={data.company} />
                <Row label="Monthly Income" value={data.monthlyIncome} />
              </tbody>
            </table>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family Profile</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Father's Details" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} />
                <Row label="Mother's Details" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} />
                <Row label="Grandfather" value={data.grandfatherName} />
                <Row label="Siblings" value={siblingsText} />
                <Row label="Native Place" value={data.nativePlace} />
              </tbody>
            </table>
          </div>
        )}

        {hasContact && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Contact & Others</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Mobile" value={`${data.mobile || ''} ${data.alternateMobile ? ` / ${data.alternateMobile}` : ''}`} />
                <Row label="Email" value={data.email} />
                <Row label="Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''} ${data.pincode || ''}`.trim()} />
                <Row label="Languages" value={data.languages} />
                <Row label="Hobbies" value={data.hobbies} />
              </tbody>
            </table>
          </div>
        )}

        {data.aboutMe && (
          <div style={{ ...styles.section, marginTop: '10px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '10px' }}>
            <div style={styles.sectionTitle}>About Me</div>
            <p style={{ fontSize: '15px', lineHeight: '1.6', textAlign: 'center', margin: 0 }}>{data.aboutMe}</p>
          </div>
        )}
      </div>
    </div>
  );
}