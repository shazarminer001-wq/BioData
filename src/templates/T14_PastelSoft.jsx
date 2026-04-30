import { A4, PhotoBox } from './shared';

export default function PastelSoft({ data: d }) {
  const pink = '#f48fb1'; const blue = '#90caf9'; const lav = '#ce93d8'; const grn = '#a5d6a7';
  return (
    <div style={{ ...A4, background: '#fafafa', fontFamily: "'Poppins','Inter',sans-serif" }}>
      <div style={{ background: 'linear-gradient(135deg,#fce4ec,#e8eaf6,#e0f7fa)', padding: '22px 40px', display: 'flex', alignItems: 'center', gap: 24 }}>
        <PhotoBox photo={d.photo} borderColor={pink} width={100} height={120} borderRadius={50} />
        <div>
          <div style={{ fontSize: 10, color: lav, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 4 }}>✿ Matrimonial Bio Data ✿</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#4a148c' }}>{d.fullName || 'Full Name'}</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 5 }}>{[d.age && `${d.age} yrs`, d.height, d.complexion].filter(Boolean).join(' · ')}</div>
        </div>
      </div>
      <div style={{ height: 4, background: `linear-gradient(90deg,${pink},${lav},${blue})` }} />
      <div style={{ padding: '16px 40px', display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <PC t="Personal" c={pink}><PR l="Date of Birth" v={d.dateOfBirth} c={pink} /><PR l="Height" v={d.height} c={pink} /><PR l="Complexion" v={d.complexion} c={pink} /><PR l="Blood Group" v={d.bloodGroup} c={pink} /><PR l="Status" v={d.maritalStatus} c={pink} /></PC>
          <PC t="Astro" c={lav} mt><PR l="Religion" v={d.religion} c={lav} /><PR l="Caste" v={d.caste} c={lav} /><PR l="Gotra" v={d.gotra} c={lav} /><PR l="Rashi/Nakshatra" v={[d.rashi, d.nakshatra].filter(Boolean).join('/')} c={lav} /><PR l="Manglik" v={d.manglik} c={lav} /></PC>
          <PC t="Contact" c={blue} mt><PR l="Mobile" v={d.mobile} c={blue} /><PR l="Email" v={d.email} c={blue} /><PR l="City/State" v={[d.city, d.state].filter(Boolean).join(', ')} c={blue} /></PC>
        </div>
        <div style={{ flex: 1 }}>
          <PC t="Education & Career" c={blue}><PR l="Qualification" v={d.education} c={blue} /><PR l="Additional" v={d.additionalQualification} c={blue} /><PR l="Occupation" v={d.occupation} c={blue} /><PR l="Company" v={d.company} c={blue} /><PR l="Income" v={d.monthlyIncome} c={blue} /></PC>
          <PC t="Family" c={grn} mt><PR l="Father" v={d.fatherName} c={grn} /><PR l="Father Work" v={d.fatherOccupation} c={grn} /><PR l="Mother" v={d.motherName} c={grn} /><PR l="Mother Work" v={d.motherOccupation} c={grn} /><PR l="Native" v={d.nativePlace} c={grn} /><PR l="Bros/Sis" v={[d.brotherCount && `B:${d.brotherCount}`, d.sisterCount && `S:${d.sisterCount}`].filter(Boolean).join(' ')} c={grn} /></PC>
          {d.aboutMe && <PC t="About Me" c={pink} mt><span style={{ fontSize: 11, color: '#555', lineHeight: 1.7 }}>{d.aboutMe}</span></PC>}
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: '8px', fontSize: 11, color: lav }}>✿ {d.hobbies || '—'} · {d.languages || '—'} ✿</div>
    </div>
  );
}
function PC({ t, c, children, mt }) { return (<div style={{ marginTop: mt ? 14 : 0 }}><div style={{ fontSize: 10, fontWeight: 700, color: c, textTransform: 'uppercase', letterSpacing: 2, borderBottom: `2px solid ${c}`, paddingBottom: 3, marginBottom: 7 }}>{t}</div><table style={{ width: '100%', borderCollapse: 'collapse' }}><tbody>{children}</tbody></table></div>); }
function PR({ l, v, c }) { if (!v) return null; return (<tr><td style={{ fontSize: 11, fontWeight: 700, color: c, paddingRight: 8, paddingBottom: 3, width: '42%', verticalAlign: 'top' }}>{l}</td><td style={{ fontSize: 11, color: '#555', paddingBottom: 3, verticalAlign: 'top' }}>: {v}</td></tr>); }
