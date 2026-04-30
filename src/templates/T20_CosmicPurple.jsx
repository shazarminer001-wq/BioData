import React from 'react';
import { A4 } from './shared';

export default function T20_CosmicPurple({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');
  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', background:'linear-gradient(160deg,#0f0c29,#302b63,#24243e)', color:'#e9d5ff', fontFamily:"'Outfit',sans-serif", overflow:'hidden'},
    header: {padding:'30px 50px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid rgba(167,139,250,0.3)', flexShrink:0},
    nameArea: {},
    name: {fontSize:'34px', fontWeight:'900', color:'#f5f3ff', margin:'0 0 5px', textTransform:'uppercase', letterSpacing:'2px'},
    profession: {fontSize:'16px', color:'#a78bfa', margin:0, letterSpacing:'2px', textTransform:'uppercase'},
    photoBox: {width:'110px', height:'140px', border:'3px solid #a78bfa', borderRadius:'12px', overflow:'hidden', boxShadow:'0 0 30px rgba(167,139,250,0.4)', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    body: {flex:1, padding:'25px 50px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'18px'},
    secTitle: {fontSize:'14px', fontWeight:'800', color:'#a78bfa', textTransform:'uppercase', letterSpacing:'2px', display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px'},
    secLine: {flex:1, height:'1px', background:'linear-gradient(90deg,rgba(167,139,250,0.5),transparent)'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    card: {background:'rgba(255,255,255,0.05)', backdropFilter:'blur(4px)', borderRadius:'8px', padding:'10px 14px', border:'1px solid rgba(167,139,250,0.2)'},
    cLbl: {fontSize:'11px', color:'#7c3aed', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'3px'},
    cVal: {fontSize:'15px', color:'#f5f3ff', fontWeight:'600'},
    footer: {borderTop:'1px solid rgba(167,139,250,0.3)', padding:'14px 50px', display:'flex', gap:'35px', flexShrink:0, background:'rgba(0,0,0,0.2)'},
    fLbl: {fontSize:'11px', color:'#7c3aed', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px'},
    fVal: {fontSize:'14px', color:'#e9d5ff', fontWeight:'700'},
  };
  const Card = ({label,value,full=false}) => value ? (
    <div style={{...s.card,gridColumn:full?'1/-1':'auto'}}><div style={s.cLbl}>{label}</div><div style={s.cVal}>{value}</div></div>
  ) : null;
  const SecTitle = ({children}) => (
    <div style={s.secTitle}>{children}<div style={s.secLine}/></div>
  );
  return (
    <div style={s.page}>
      <div style={s.header}>
        <div><h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1><p style={s.profession}>{data.occupation||'Professional'}</p></div>
        {data.photo&&<div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
      </div>
      <div style={s.body}>
        {hasPersonal&&<div><SecTitle>Personal Details</SecTitle><div style={s.grid}>
          <Card label="Date of Birth" value={data.dateOfBirth}/><Card label="Age" value={data.age}/>
          <Card label="Birth Place" value={data.placeOfBirth}/><Card label="Height" value={data.height}/>
          <Card label="Blood Group" value={data.bloodGroup}/><Card label="Marital Status" value={data.maritalStatus}/>
        </div></div>}
        {hasCareer&&<div><SecTitle>Career & Education</SecTitle><div style={s.grid}>
          <Card label="Education" value={data.education} full/><Card label="Specialization" value={data.additionalQualification} full/>
          <Card label="Occupation" value={data.occupation}/><Card label="Company" value={data.company}/>
          <Card label="Monthly Income" value={data.monthlyIncome}/>
        </div></div>}
        {hasFamily&&<div><SecTitle>Family Background</SecTitle><div style={s.grid}>
          <Card label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
          <Card label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
          <Card label="Grandfather" value={data.grandfatherName}/><Card label="Native Place" value={data.nativePlace}/>
          <Card label="Siblings" value={siblings} full/>
        </div></div>}
        {(data.languages||data.hobbies||data.address)&&<div><SecTitle>Extras & Contact</SecTitle><div style={s.grid}>
          <Card label="Languages" value={data.languages}/><Card label="Hobbies" value={data.hobbies}/>
          <Card label="Address" value={`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()} full/>
        </div></div>}
        {data.aboutMe&&<div><SecTitle>About Me</SecTitle>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#ddd6fe',margin:0,borderLeft:'4px solid #7c3aed',paddingLeft:'14px'}}>{data.aboutMe}</p>
        </div>}
      </div>
      <div style={s.footer}>
        {data.mobile&&<div><div style={s.fLbl}>Mobile</div><div style={s.fVal}>{data.mobile}</div></div>}
        {data.alternateMobile&&<div><div style={s.fLbl}>Alt Mobile</div><div style={s.fVal}>{data.alternateMobile}</div></div>}
        {data.email&&<div><div style={s.fLbl}>Email</div><div style={s.fVal}>{data.email}</div></div>}
        {data.city&&<div><div style={s.fLbl}>City</div><div style={s.fVal}>{data.city}</div></div>}
      </div>
    </div>
  );
}
