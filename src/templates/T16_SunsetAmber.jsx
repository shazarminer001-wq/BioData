import React from 'react';
import { A4 } from './shared';

export default function T16_SunsetAmber({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');
  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', backgroundColor:'#fffbeb', fontFamily:"'Georgia',serif", overflow:'hidden'},
    topStripe: {height:'10px', background:'linear-gradient(90deg,#b45309,#f59e0b,#fbbf24,#f59e0b,#b45309)', flexShrink:0},
    header: {padding:'30px 55px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #fde68a', flexShrink:0},
    nameArea: {},
    name: {fontSize:'36px', fontWeight:'bold', color:'#78350f', margin:'0 0 5px', textTransform:'uppercase', letterSpacing:'2px'},
    profession: {fontSize:'17px', color:'#b45309', margin:0, fontStyle:'italic'},
    photoBox: {width:'110px', height:'140px', border:'4px solid #f59e0b', borderRadius:'8px', overflow:'hidden', boxShadow:'0 4px 15px rgba(245,158,11,0.3)', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    body: {flex:1, padding:'25px 55px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'18px'},
    secTitle: {fontSize:'14px', fontWeight:'bold', color:'#92400e', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'2px solid #f59e0b', paddingBottom:'5px', marginBottom:'10px'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    row: {display:'flex', fontSize:'15px', paddingBottom:'6px', borderBottom:'1px solid #fde68a'},
    lbl: {width:'145px', fontWeight:'700', color:'#92400e', flexShrink:0, fontSize:'14px'},
    val: {flex:1, color:'#1c1917'},
    footer: {background:'linear-gradient(135deg,#92400e,#b45309)', padding:'14px 55px', display:'flex', gap:'40px', flexShrink:0},
    fLbl: {fontSize:'11px', color:'#fde68a', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px'},
    fVal: {fontSize:'14px', color:'#fff', fontWeight:'700'},
  };
  const R = ({label,value,full=false}) => value ? (
    <div style={{...s.row,gridColumn:full?'1/-1':'auto'}}><span style={s.lbl}>{label}</span><span style={s.val}>: {value}</span></div>
  ) : null;
  return (
    <div style={s.page}>
      <div style={s.topStripe}/>
      <div style={s.header}>
        <div><h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1><p style={s.profession}>{data.occupation||'Professional'}</p></div>
        {data.photo&&<div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
      </div>
      <div style={s.body}>
        {hasPersonal&&<div><div style={s.secTitle}>Personal Information</div><div style={s.grid}>
          <R label="Date of Birth" value={data.dateOfBirth}/><R label="Age" value={data.age}/>
          <R label="Birth Place" value={data.placeOfBirth}/><R label="Height" value={data.height}/>
          <R label="Blood Group" value={data.bloodGroup}/><R label="Marital Status" value={data.maritalStatus}/>
        </div></div>}
        {hasCareer&&<div><div style={s.secTitle}>Career & Education</div><div style={s.grid}>
          <R label="Education" value={data.education} full/><R label="Specialization" value={data.additionalQualification} full/>
          <R label="Occupation" value={data.occupation}/><R label="Company" value={data.company}/>
          <R label="Monthly Income" value={data.monthlyIncome}/>
        </div></div>}
        {hasFamily&&<div><div style={s.secTitle}>Family Details</div><div style={s.grid}>
          <R label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
          <R label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
          <R label="Grandfather" value={data.grandfatherName}/><R label="Native Place" value={data.nativePlace}/>
          <R label="Siblings" value={siblings} full/>
        </div></div>}
        {(data.languages||data.hobbies||data.address)&&<div><div style={s.secTitle}>Contact & Others</div><div style={s.grid}>
          <R label="Languages" value={data.languages}/><R label="Hobbies" value={data.hobbies}/>
          <R label="Address" value={`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()} full/>
        </div></div>}
        {data.aboutMe&&<div><div style={s.secTitle}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#44403c',margin:0,fontStyle:'italic',borderLeft:'3px solid #f59e0b',paddingLeft:'12px'}}>{data.aboutMe}</p>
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
