import React from 'react';
import { A4 } from './shared';

export default function T15_TitaniumGray({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', backgroundColor:'#111827', color:'#f9fafb', fontFamily:"'Inter',sans-serif", overflow:'hidden'},
    header: {background:'linear-gradient(135deg,#1f2937,#374151)', padding:'35px 55px', display:'flex', alignItems:'center', gap:'30px', borderBottom:'1px solid #4b5563', flexShrink:0},
    photoBox: {width:'110px', height:'140px', border:'3px solid #6b7280', borderRadius:'10px', overflow:'hidden', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    headerText: {flex:1},
    name: {fontSize:'34px', fontWeight:'900', margin:'0 0 6px', textTransform:'uppercase', letterSpacing:'1px', color:'#f9fafb'},
    profession: {fontSize:'16px', color:'#9ca3af', margin:'0 0 12px', letterSpacing:'2px', textTransform:'uppercase'},
    badges: {display:'flex', gap:'10px', flexWrap:'wrap'},
    badge: {padding:'4px 12px', border:'1px solid #4b5563', borderRadius:'20px', fontSize:'12px', color:'#d1d5db', fontWeight:'600'},
    body: {flex:1, padding:'28px 55px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'20px'},
    secTitle: {fontSize:'13px', fontWeight:'800', color:'#9ca3af', textTransform:'uppercase', letterSpacing:'3px', marginBottom:'12px', display:'flex', alignItems:'center', gap:'12px'},
    secDash: {flex:1, height:'1px', backgroundColor:'#374151'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    row: {backgroundColor:'#1f2937', borderRadius:'6px', padding:'10px 14px', borderLeft:'3px solid #4b5563'},
    rLbl: {fontSize:'11px', color:'#6b7280', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'3px'},
    rVal: {fontSize:'15px', color:'#f9fafb', fontWeight:'600'},
    footer: {backgroundColor:'#1f2937', borderTop:'1px solid #374151', padding:'15px 55px', display:'flex', gap:'40px', flexShrink:0},
    fLbl: {fontSize:'11px', color:'#6b7280', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px'},
    fVal: {fontSize:'14px', color:'#e5e7eb', fontWeight:'700'},
  };

  const Row = ({label,value,full=false}) => value ? (
    <div style={{...s.row, gridColumn:full?'1/-1':'auto'}}>
      <div style={s.rLbl}>{label}</div><div style={s.rVal}>{value}</div>
    </div>
  ) : null;

  const SecTitle = ({children}) => (
    <div style={s.secTitle}>{children}<div style={s.secDash}/></div>
  );

  return (
    <div style={s.page}>
      <div style={s.header}>
        {data.photo&&<div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
        <div style={s.headerText}>
          <h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1>
          <p style={s.profession}>{data.occupation||'Professional'}</p>
          <div style={s.badges}>
            {data.education&&<span style={s.badge}>{data.education}</span>}
            {data.maritalStatus&&<span style={s.badge}>{data.maritalStatus}</span>}
            {data.city&&<span style={s.badge}>{data.city}</span>}
          </div>
        </div>
      </div>
      <div style={s.body}>
        {hasPersonal&&<div>
          <SecTitle>Personal Details</SecTitle>
          <div style={s.grid}>
            <Row label="Date of Birth" value={data.dateOfBirth}/>
            <Row label="Age" value={data.age}/>
            <Row label="Birth Place" value={data.placeOfBirth}/>
            <Row label="Height" value={data.height}/>
            <Row label="Blood Group" value={data.bloodGroup}/>
            <Row label="Marital Status" value={data.maritalStatus}/>
          </div>
        </div>}
        {hasCareer&&<div>
          <SecTitle>Career & Education</SecTitle>
          <div style={s.grid}>
            <Row label="Education" value={data.education} full/>
            <Row label="Specialization" value={data.additionalQualification} full/>
            <Row label="Occupation" value={data.occupation}/>
            <Row label="Company" value={data.company}/>
            <Row label="Monthly Income" value={data.monthlyIncome}/>
          </div>
        </div>}
        {hasFamily&&<div>
          <SecTitle>Family Background</SecTitle>
          <div style={s.grid}>
            <Row label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
            <Row label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
            <Row label="Grandfather" value={data.grandfatherName}/>
            <Row label="Native Place" value={data.nativePlace}/>
            <Row label="Siblings" value={siblings} full/>
          </div>
        </div>}
        {(data.languages||data.hobbies||data.address)&&<div>
          <SecTitle>Extras & Contact</SecTitle>
          <div style={s.grid}>
            <Row label="Languages Known" value={data.languages}/>
            <Row label="Hobbies" value={data.hobbies}/>
            <Row label="Full Address" value={`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()} full/>
          </div>
        </div>}
        {data.aboutMe&&<div>
          <SecTitle>About Me</SecTitle>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#d1d5db',margin:0}}>{data.aboutMe}</p>
        </div>}
      </div>
      <div style={s.footer}>
        {data.mobile&&<div><div style={s.fLbl}>Primary Mobile</div><div style={s.fVal}>{data.mobile}</div></div>}
        {data.alternateMobile&&<div><div style={s.fLbl}>Alt Mobile</div><div style={s.fVal}>{data.alternateMobile}</div></div>}
        {data.email&&<div><div style={s.fLbl}>Email</div><div style={s.fVal}>{data.email}</div></div>}
      </div>
    </div>
  );
}
