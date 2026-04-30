import React from 'react';
import { A4 } from './shared';

export default function T21_ModernCorporate({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount > 1 ? 's' : ''}${data.brotherMarried ? ` (${data.brotherMarried} Married)` : ''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount > 1 ? 's' : ''}${data.sisterMarried ? ` (${data.sisterMarried} Married)` : ''}`
  ].filter(Boolean).join(', ');

  const hasCareer = data.education || data.occupation || data.company || data.monthlyIncome;
  const hasFamily = data.fatherName || data.motherName || data.grandfatherName || data.nativePlace || siblings;

  const s = {
    page: { ...A4, backgroundColor: '#ffffff', color: '#111827', fontFamily: "'Inter', sans-serif", display: 'flex', flexDirection: 'column', overflow: 'hidden' },
    header: { backgroundColor: '#4b4b4b', color: '#ffffff', padding: '30px 40px', textAlign: 'center', flexShrink: 0 },
    name: { fontSize: '38px', fontWeight: 'bold', margin: '0 0 12px 0', letterSpacing: '1px' },
    contact: { fontSize: '14px', margin: 0, color: '#f3f4f6' },
    body: { flex: 1, padding: '40px 50px', display: 'flex', flexDirection: 'column', gap: '25px' },
    topSection: { display: 'flex', justifyContent: 'space-between', gap: '20px' },
    topList: { flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'flex-start', paddingTop: '5px' },
    photoBox: { width: '110px', height: '140px', border: '1px solid #000', padding: '2px', backgroundColor: '#fff', flexShrink: 0 },
    photo: { width: '100%', height: '100%', objectFit: 'cover' },
    section: { display: 'flex', flexDirection: 'column', gap: '12px' },
    secTitle: { fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 5px 0' },
    row: { display: 'flex', fontSize: '15px', lineHeight: '1.5' },
    lbl: { width: '180px', color: '#111827', fontSize: '15px', fontWeight: '500' },
    val: { flex: 1, color: '#111827', fontSize: '15px' },
  };

  const Row = ({ label, value }) => value ? (
    <div style={s.row}>
      <span style={s.lbl}>{label}:</span>
      <span style={s.val}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.name}>{data.fullName || 'YOUR NAME'}</h1>
        <p style={s.contact}>
          {[
            data.mobile && `Phone Number: ${data.mobile}`,
            data.alternateMobile && `Alt Phone: ${data.alternateMobile}`,
            data.email && `Email Address: ${data.email}`
          ].filter(Boolean).join('  |  ')}
        </p>
      </div>
      <div style={s.body}>
        <div style={s.topSection}>
          <div style={s.topList}>
            <Row label="Date of Birth" value={data.dateOfBirth} />
            <Row label="Age" value={data.age} />
            <Row label="Height" value={data.height} />
            <Row label="Blood Group" value={data.bloodGroup} />
            <Row label="Marital Status" value={data.maritalStatus} />
            <Row label="Birth Place" value={data.placeOfBirth} />
            <Row label="Address" value={`${data.address || ''} ${data.city || ''} ${data.state || ''}`.trim()} />
          </div>
          {data.photo && (
            <div style={s.photoBox}>
              <img src={data.photo} alt="" style={s.photo} />
            </div>
          )}
        </div>

        {hasCareer && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Career & Education</h2>
            <Row label="Education" value={data.education} />
            <Row label="Specialization" value={data.additionalQualification} />
            <Row label="Occupation" value={data.occupation} />
            <Row label="Company" value={data.company} />
            <Row label="Monthly Income" value={data.monthlyIncome} />
          </div>
        )}

        {hasFamily && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Family Details</h2>
            <Row label="Father's Name" value={data.fatherName ? `${data.fatherName} ${data.fatherOccupation ? `(${data.fatherOccupation})` : ''}` : ''} />
            <Row label="Mother's Name" value={data.motherName ? `${data.motherName} ${data.motherOccupation ? `(${data.motherOccupation})` : ''}` : ''} />
            <Row label="Grandfather" value={data.grandfatherName} />
            <Row label="Native Place" value={data.nativePlace} />
            <Row label="Siblings" value={siblings} />
          </div>
        )}

        {(data.languages || data.hobbies) && (
          <div style={s.section}>
            <h2 style={s.secTitle}>Extras</h2>
            <Row label="Languages Known" value={data.languages} />
            <Row label="Hobbies" value={data.hobbies} />
          </div>
        )}

        {data.aboutMe && (
          <div style={s.section}>
            <h2 style={s.secTitle}>About Me</h2>
            <p style={{ fontSize: '15px', lineHeight: '1.6', margin: 0, color: '#111827' }}>{data.aboutMe}</p>
          </div>
        )}
      </div>
    </div>
  );
}
