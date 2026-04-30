import React from 'react';
import { A4 } from './shared';

export default function T07_SiliconValley({ data }) {
  const siblingsText = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth || data.placeOfBirth || data.age || data.height || data.bloodGroup || data.maritalStatus;
  const hasCareer = data.education || data.additionalQualification || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblingsText;
  const hasContact = data.mobile || data.alternateMobile || data.email || data.address || data.city;

  const styles = {
    container: { ...A4, backgroundColor: '#0f172a', color: '#94a3b8', fontFamily: "'Outfit', sans-serif", display: 'flex', flexDirection: 'column' },
    header: { padding: '35px 45px', backgroundColor: '#1e293b', borderBottom: '3px solid #38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 },
    nameBox: { flex: 1 },
    name: { fontSize: '34px', fontWeight: '900', color: '#f8fafc', margin: '0 0 8px 0', letterSpacing: '-1.5px' },
    profession: { fontSize: '18px', color: '#38bdf8', margin: 0, fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' },
    photoBox: { width: '110px', height: '140px', borderRadius: '15px', overflow: 'hidden', border: '3px solid #38bdf8', boxShadow: '0 0 25px rgba(56, 189, 248, 0.2)', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    body: { padding: '35px 45px', flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignContent: 'center' },
    column: { display: 'flex', flexDirection: 'column', gap: '25px' },
    section: { display: 'flex', flexDirection: 'column', gap: '12px' },
    sectionTitle: { fontSize: '16px', fontWeight: '800', color: '#f8fafc', textTransform: 'uppercase', letterSpacing: '1.5px', display: 'flex', alignItems: 'center', gap: '10px' },
    sectionDot: { width: '8px', height: '8px', backgroundColor: '#38bdf8', borderRadius: '50%', boxShadow: '0 0 8px #38bdf8' },
    item: { display: 'flex', flexDirection: 'column', gap: '4px' },
    label: { fontSize: '13px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' },
    value: { fontSize: '15px', color: '#f8fafc', fontWeight: '600' },
    contactBox: { backgroundColor: '#1e293b', padding: '25px', borderRadius: '15px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', gap: '15px', gridColumn: '1 / -1' }
  };

  const Item = ({ label, value }) => value ? (
    <div style={styles.item}>
      <div style={styles.label}>{label}</div>
      <div style={styles.value}>{value}</div>
    </div>
  ) : null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.nameBox}>
          <h1 style={styles.name}>{data.fullName || 'USER_NAME'}</h1>
          <p style={styles.profession}><span style={{ color: '#38bdf8' }}>&gt;_</span> {data.occupation || 'PROFESSIONAL'}</p>
        </div>
        {data.photo && (
          <div style={styles.photoBox}>
            <img src={data.photo} alt="Profile" style={styles.photo} />
          </div>
        )}
      </div>

      <div style={styles.body}>
        <div style={styles.column}>
          {hasPersonal && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}><div style={styles.sectionDot}></div> IDENTITY.LOG</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="BIRTH_DATE" value={data.dateOfBirth} />
                <Item label="AGE_YRS" value={data.age} />
                <Item label="BIRTH_LOC" value={data.placeOfBirth} />
                <Item label="PHYS_HEIGHT" value={data.height} />
                <Item label="BLOOD_TYPE" value={data.bloodGroup} />
                <Item label="MARITAL_STATUS" value={data.maritalStatus} />
              </div>
            </div>
          )}

          {(data.languages || data.hobbies) && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}><div style={styles.sectionDot}></div> ASSETS.CFG</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="LANGUAGES" value={data.languages} />
                <Item label="INTERESTS" value={data.hobbies} />
              </div>
            </div>
          )}
        </div>

        <div style={styles.column}>
          {hasCareer && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}><div style={styles.sectionDot}></div> CAREER.EXE</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="QUALIFICATION" value={data.education} />
                <Item label="SPECIALIZATION" value={data.additionalQualification} />
                <Item label="ORG_NAME" value={data.company} />
                <Item label="INCOME_MONTHLY" value={data.monthlyIncome} />
              </div>
            </div>
          )}

          {hasFamily && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}><div style={styles.sectionDot}></div> FAMILY.ROOT</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Item label="FATHER_NAME" value={data.fatherName ? `${data.fatherName} (${data.fatherOccupation || 'N/A'})` : ''} />
                <Item label="MOTHER_NAME" value={data.motherName ? `${data.motherName} (${data.motherOccupation || 'N/A'})` : ''} />
                <Item label="GRAND_PARENT" value={data.grandfatherName} />
                <Item label="NATIVE_ROOTS" value={data.nativePlace} />
                <Item label="SIBLINGS_INFO" value={siblingsText} />
              </div>
            </div>
          )}
        </div>

        {hasContact && (
          <div style={styles.contactBox}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              <Item label="PRIMARY_PHONE" value={data.mobile} />
              <Item label="ALT_PHONE" value={data.alternateMobile} />
              <Item label="EMAIL_ID" value={data.email} />
              <Item label="LOCATION" value={`${data.city || ''}, ${data.state || ''} ${data.pincode || ''}`.trim()} />
            </div>
            {data.address && <Item label="PHYSICAL_ADDRESS" value={data.address} />}
            {data.aboutMe && (
              <div style={{ marginTop: '10px', borderTop: '1px solid #334155', paddingTop: '15px' }}>
                <div style={styles.label}>ABOUT_ME:</div>
                <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#cbd5e1', margin: '5px 0 0 0' }}>{data.aboutMe}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}