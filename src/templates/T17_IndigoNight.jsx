import React from 'react';
import { A4 } from './shared';

export default function T17_IndigoNight({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');
  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', backgroundColor:'#1e1b4b', color:'#e0e7ff', fontFamily:"'Inter',sans-serif", overflow:'hidden'},
    left: {width:'260px', background:'linear-gradient(180deg,#312e81,#1e1b4b)', padding:'35px 22px', display:'flex', flexDirection:'column', gap:'22px', borderRight:'1px solid rgba(129,140,248,0.2)', flexShrink:0},
    photoBox: {width:'110px', height:'140px', borderRadius:'10px', overflow:'hidden', border:'3px solid #818cf8', margin:'0 auto', flexShrink:0, boxShadow:'0 0 25px rgba(129,140,248,0.4)'},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    sName: {fontSize:'20px', fontWeight:'900', color:'#f0f4ff', textAlign:'center', textTransform:'uppercase', margin:'0 0 4px'},
    sProf: {fontSize:'12px', color:'#818cf8', textAlign:'center', textTransform:'uppercase', letterSpacing:'2px'},
    sSecTitle: {fontSize:'12px', fontWeight:'800', color:'#818cf8', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'1px solid rgba(129,140,248,0.3)', paddingBottom:'5px', marginBottom:'8px'},
    sItem: {marginBottom:'8px'},
    sLbl: {fontSize:'11px', color:'#6366f1', textTransform:'uppercase', letterSpacing:'1px'},
    sVal: {fontSize:'14px', color:'#e0e7ff', fontWeight:'600'},
    right: {flex:1, padding:'35px 38px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'20px'},
    rSecTitle: {fontSize:'14px', fontWeight:'800', color:'#818cf8', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'1px solid #312e81', paddingBottom:'6px', marginBottom:'12px'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    card: {backgroundColor:'#312e81', borderRadius:'8px', padding:'10px 14px'},
    cLbl: {fontSize:'11px', color:'#6366f1', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'3px'},
    cVal: {fontSize:'15px', color:'#e0e7ff', fontWeight:'600'},
  };
  const SItem = ({label,value}) => value ? <div style={s.sItem}><div style={s.sLbl}>{label}</div><div style={s.sVal}>{value}</div></div> : null;
  const Card = ({label,value,full=false}) => value ? (
    <div style={{...s.card,gridColumn:full?'1/-1':'auto'}}><div style={s.cLbl}>{label}</div><div style={s.cVal}>{value}</div></div>
  ) : null;
  return (
    <div style={s.page}>
      <div style={s.left}>
        {data.photo&&<div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
        <div><div style={s.sName}>{data.fullName||'YOUR NAME'}</div><div style={s.sProf}>{data.occupation||'Professional'}</div></div>
        {hasPersonal&&<div><div style={s.sSecTitle}>Profile</div>
          <SItem label="Date of Birth" value={data.dateOfBirth}/>
          <SItem label="Age" value={data.age}/>
          <SItem label="Height" value={data.height}/>
          <SItem label="Blood Group" value={data.bloodGroup}/>
          <SItem label="Marital Status" value={data.maritalStatus}/>
        </div>}
        <div><div style={s.sSecTitle}>Contact</div>
          <SItem label="Mobile" value={data.mobile}/>
          <SItem label="Alt Mobile" value={data.alternateMobile}/>
          <SItem label="Email" value={data.email}/>
          <SItem label="City" value={`${data.city||''}${data.state?', '+data.state:''}`}/>
        </div>
        {(data.languages||data.hobbies)&&<div><div style={s.sSecTitle}>Extras</div>
          <SItem label="Languages" value={data.languages}/>
          <SItem label="Hobbies" value={data.hobbies}/>
        </div>}
      </div>
      <div style={s.right}>
        {hasCareer&&<div><div style={s.rSecTitle}>Education & Career</div><div style={s.grid}>
          <Card label="Education" value={data.education} full/>
          <Card label="Specialization" value={data.additionalQualification} full/>
          <Card label="Occupation" value={data.occupation}/>
          <Card label="Company" value={data.company}/>
          <Card label="Monthly Income" value={data.monthlyIncome}/>
          <Card label="Birth Place" value={data.placeOfBirth}/>
        </div></div>}
        {hasFamily&&<div><div style={s.rSecTitle}>Family Details</div><div style={s.grid}>
          <Card label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
          <Card label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
          <Card label="Grandfather" value={data.grandfatherName}/>
          <Card label="Native Place" value={data.nativePlace}/>
          <Card label="Siblings" value={siblings} full/>
        </div></div>}
        <div><div style={s.rSecTitle}>Address</div>
          <p style={{fontSize:'15px',color:'#c7d2fe',lineHeight:'1.6',margin:0}}>{`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()||'Not provided'}</p>
        </div>
        {data.aboutMe&&<div><div style={s.rSecTitle}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#c7d2fe',margin:0,borderLeft:'4px solid #6366f1',paddingLeft:'14px'}}>{data.aboutMe}</p>
        </div>}
      </div>
    </div>
  );
}
