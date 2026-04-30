import React from 'react';
import { A4 } from './shared';

export default function T12_OceanDepth({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', backgroundColor:'#0c1445', color:'#e2e8f0', fontFamily:"'Outfit',sans-serif", overflow:'hidden'},
    left: {width:'270px', background:'linear-gradient(180deg,#0f2060,#0c1445)', padding:'35px 25px', display:'flex', flexDirection:'column', gap:'25px', flexShrink:0, borderRight:'1px solid rgba(56,189,248,0.2)'},
    right: {flex:1, padding:'35px 40px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'22px'},
    photoWrap: {width:'110px', height:'140px', border:'3px solid #38bdf8', borderRadius:'8px', overflow:'hidden', margin:'0 auto', boxShadow:'0 0 20px rgba(56,189,248,0.3)', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    nameBlock: {textAlign:'center'},
    name: {fontSize:'22px', fontWeight:'900', color:'#f8fafc', textTransform:'uppercase', letterSpacing:'1px', margin:'0 0 5px'},
    profession: {fontSize:'13px', color:'#38bdf8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'2px', margin:0},
    lSecTitle: {fontSize:'13px', fontWeight:'800', color:'#38bdf8', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'1px solid rgba(56,189,248,0.3)', paddingBottom:'6px', marginBottom:'10px'},
    lItem: {display:'flex', flexDirection:'column', gap:'2px', marginBottom:'8px'},
    lLabel: {fontSize:'11px', color:'#64748b', textTransform:'uppercase', letterSpacing:'1px'},
    lVal: {fontSize:'14px', color:'#e2e8f0', fontWeight:'600'},
    rSecTitle: {fontSize:'15px', fontWeight:'800', color:'#38bdf8', textTransform:'uppercase', letterSpacing:'1.5px', borderLeft:'4px solid #38bdf8', paddingLeft:'12px', marginBottom:'12px'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    row: {display:'flex', flexDirection:'column', gap:'3px'},
    rLabel: {fontSize:'11px', color:'#64748b', textTransform:'uppercase', letterSpacing:'1px'},
    rVal: {fontSize:'15px', color:'#f1f5f9', fontWeight:'600'},
  };

  const LItem = ({label,value}) => value ? (
    <div style={s.lItem}><span style={s.lLabel}>{label}</span><span style={s.lVal}>{value}</span></div>
  ) : null;

  const RItem = ({label,value,full=false}) => value ? (
    <div style={{...s.row,gridColumn:full?'1/-1':'auto'}}>
      <span style={s.rLabel}>{label}</span>
      <span style={s.rVal}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.left}>
        {data.photo && <div style={s.photoWrap}><img src={data.photo} alt="" style={s.photo}/></div>}
        <div style={s.nameBlock}>
          <h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1>
          <p style={s.profession}>{data.occupation||'Professional'}</p>
        </div>
        {hasPersonal && <div>
          <div style={s.lSecTitle}>Profile</div>
          <LItem label="Date of Birth" value={data.dateOfBirth}/>
          <LItem label="Age" value={data.age}/>
          <LItem label="Height" value={data.height}/>
          <LItem label="Blood Group" value={data.bloodGroup}/>
          <LItem label="Marital Status" value={data.maritalStatus}/>
        </div>}
        <div>
          <div style={s.lSecTitle}>Contact</div>
          <LItem label="Mobile" value={data.mobile}/>
          <LItem label="Alt Mobile" value={data.alternateMobile}/>
          <LItem label="Email" value={data.email}/>
          <LItem label="City" value={data.city}/>
        </div>
        {(data.languages||data.hobbies) && <div>
          <div style={s.lSecTitle}>Extras</div>
          <LItem label="Languages" value={data.languages}/>
          <LItem label="Hobbies" value={data.hobbies}/>
        </div>}
      </div>
      <div style={s.right}>
        {hasCareer && <div>
          <div style={s.rSecTitle}>Education & Career</div>
          <div style={s.grid}>
            <RItem label="Qualification" value={data.education} full/>
            <RItem label="Specialization" value={data.additionalQualification} full/>
            <RItem label="Occupation" value={data.occupation}/>
            <RItem label="Company" value={data.company}/>
            <RItem label="Monthly Income" value={data.monthlyIncome}/>
            <RItem label="Birth Place" value={data.placeOfBirth}/>
          </div>
        </div>}
        {hasFamily && <div>
          <div style={s.rSecTitle}>Family Roots</div>
          <div style={s.grid}>
            <RItem label="Father Details" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
            <RItem label="Mother Details" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
            <RItem label="Grandfather" value={data.grandfatherName}/>
            <RItem label="Native Place" value={data.nativePlace}/>
            <RItem label="Siblings" value={siblings} full/>
          </div>
        </div>}
        <div>
          <div style={s.rSecTitle}>Address</div>
          <p style={{fontSize:'15px',color:'#cbd5e1',lineHeight:'1.6',margin:0}}>{`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()||'Not provided'}</p>
        </div>
        {data.aboutMe && <div>
          <div style={s.rSecTitle}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#cbd5e1',margin:0,borderLeft:'3px solid #0ea5e9',paddingLeft:'12px'}}>{data.aboutMe}</p>
        </div>}
      </div>
    </div>
  );
}
