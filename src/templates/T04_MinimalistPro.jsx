import React from 'react';
import { A4 } from './shared';

export default function T04_MinimalistPro({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, backgroundColor: '#ffffff', color: '#111827', padding: '50px', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #111827', paddingBottom: '25px', marginBottom: '30px', flexShrink: 0 },
    name: { fontSize: '34px', fontWeight: '900', color: '#111827', margin: '0 0 5px 0' },
    profession: { fontSize: '18px', color: '#6b7280', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '2px' },
    photoBox: { width: '110px', height: '140px', borderRadius: '10px', overflow: 'hidden', backgroundColor: '#f3f4f6', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '30px' },
    section: { display: 'flex', flexDirection: 'column' },
    sectionTitle: { fontSize: '14px', fontWeight: '800', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 15px 0' },
    table: { width: '100%', borderCollapse: 'collapse' },
    tdLabel: { width: '30%', padding: '10px 0', fontWeight: '600', color: '#6b7280', fontSize: '14px', verticalAlign: 'top' },
    tdValue: { width: '70%', padding: '10px 0', color: '#111827', fontWeight: '700', fontSize: '16px', verticalAlign: 'top' },
    footer: { marginTop: 'auto', borderTop: '1px solid #e5e7eb', paddingTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', flexShrink: 0 },
    fLabel: { fontSize: '13px', fontWeight: '800', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '4px' },
    fValue: { color: '#111827', fontSize: '15px', fontWeight: '700' }
  };

  const Row = ({ label, value }) => value ? (
    <tr>
      <td style={styles.tdLabel}>{label}</td>
      <td style={styles.tdValue}>{value}</td>
    </tr>
  ) : null;

  return (
    <div style={styles.container}>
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

      <div style={styles.body}>
        {hasPersonal && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Identity</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Born" value={`${data.dateOfBirth || ''} in ${data.placeOfBirth || ''}`} />
                <Row label="Age" value={`${data.age || 'N/A'} Years`} />
                <Row label="Profile" value={`${data.height || ''} | ${data.bloodGroup || ''} | ${data.maritalStatus || ''}`.trim().replace(/^\| | \|$/g, '')} />
              </tbody>
            </table>
          </div>
        )}

        {hasCareer && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Career & Education</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Education" value={`${data.education || ''} ${data.additionalQualification ? `(${data.additionalQualification})` : ''}`} />
                <Row label="Profession" value={`${data.occupation || ''} at ${data.company || ''}`} />
                <Row label="Earnings" value={data.monthlyIncome} />
              </tbody>
            </table>
          </div>
        )}

        {hasFamily && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Family History</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Father" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} />
                <Row label="Mother" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} />
                <Row label="Grandparent" value={data.grandfatherName} />
                <Row label="Siblings" value={siblingsText} />
                <Row label="Native" value={data.nativePlace} />
              </tbody>
            </table>
          </div>
        )}

        {(data.hobbies || data.languages || data.aboutMe) && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Extras</div>
            <table style={styles.table}>
              <tbody>
                <Row label="Languages" value={data.languages} />
                <Row label="Interests" value={data.hobbies} />
              </tbody>
            </table>
            {data.aboutMe && <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#374151', margin: '10px 0 0 0' }}>{data.aboutMe}</p>}
          </div>
        )}
      </div>

      <div style={styles.footer}>
        <div><div style={styles.fLabel}>Mobile</div><div style={styles.fValue}>{data.mobile}</div></div>
        <div><div style={styles.fLabel}>Alt Mobile</div><div style={styles.fValue}>{data.alternateMobile}</div></div>
        <div><div style={styles.fLabel}>Email</div><div style={styles.fValue}>{data.email}</div></div>
        <div><div style={styles.fLabel}>Location</div><div style={styles.fValue}>{data.city || 'N/A'}</div></div>
      </div>
    </div>
  );
}