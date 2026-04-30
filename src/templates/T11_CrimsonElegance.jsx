import React from 'react';
import { A4 } from './shared';

export default function T11_CrimsonElegance({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;
  const hasContact = data.mobile||data.email||data.address||data.city;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', backgroundColor:'#fff', fontFamily:"'Georgia', serif", overflow:'hidden'},
    topBand: {background:'linear-gradient(135deg,#7f1d1d,#dc2626)', padding:'40px 55px 30px', color:'#fff', flexShrink:0},
    topInner: {display:'flex', justifyContent:'space-between', alignItems:'center'},
    name: {fontSize:'36px', fontWeight:'bold', margin:'0 0 6px', textTransform:'uppercase', letterSpacing:'2px'},
    profession: {fontSize:'17px', color:'#fca5a5', margin:0, fontStyle:'italic'},
    photoBox: {width:'110px', height:'140px', border:'4px solid rgba(255,255,255,0.4)', overflow:'hidden', borderRadius:'6px', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    redLine: {height:'5px', background:'linear-gradient(90deg,#7f1d1d,#f87171,#7f1d1d)', flexShrink:0},
    body: {flex:1, padding:'30px 55px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'22px'},
    secHead: {fontSize:'15px', fontWeight:'bold', color:'#7f1d1d', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'2px solid #fca5a5', paddingBottom:'5px', marginBottom:'12px'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', rowGap:'10px', columnGap:'30px'},
    row: {display:'flex', fontSize:'15px', lineHeight:'1.5'},
    lbl: {width:'145px', fontWeight:'700', color:'#991b1b', flexShrink:0},
    val: {flex:1, color:'#1c1917'},
    footer: {background:'#7f1d1d', color:'#fff', padding:'15px 55px', display:'flex', gap:'35px', flexShrink:0, fontSize:'14px', flexWrap:'wrap'},
    fItem: {display:'flex', flexDirection:'column', gap:'2px'},
    fLbl: {fontSize:'11px', color:'#fca5a5', textTransform:'uppercase', letterSpacing:'1px'},
    fVal: {fontSize:'14px', fontWeight:'700'},
  };

  const R = ({label,value,full=false}) => value ? (
    <div style={{...s.row, gridColumn:full?'1/-1':'auto'}}>
      <span style={s.lbl}>{label}</span>
      <span style={s.val}>: {value}</span>
    </div>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.topBand}>
        <div style={s.topInner}>
          <div>
            <h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1>
            <p style={s.profession}>{data.occupation||'Professional'}</p>
          </div>
          {data.photo && <div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
        </div>
      </div>
      <div style={s.redLine}/>
      <div style={s.body}>
        {hasPersonal && <div>
          <div style={s.secHead}>Personal Information</div>
          <div style={s.grid}>
            <R label="Date of Birth" value={data.dateOfBirth}/>
            <R label="Age" value={data.age}/>
            <R label="Birth Place" value={data.placeOfBirth}/>
            <R label="Height" value={data.height}/>
            <R label="Blood Group" value={data.bloodGroup}/>
            <R label="Marital Status" value={data.maritalStatus}/>
          </div>
        </div>}
        {hasCareer && <div>
          <div style={s.secHead}>Career & Education</div>
          <div style={s.grid}>
            <R label="Education" value={data.education} full/>
            <R label="Specialization" value={data.additionalQualification} full/>
            <R label="Occupation" value={data.occupation}/>
            <R label="Company" value={data.company}/>
            <R label="Monthly Income" value={data.monthlyIncome}/>
          </div>
        </div>}
        {hasFamily && <div>
          <div style={s.secHead}>Family Background</div>
          <div style={s.grid}>
            <R label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
            <R label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
            <R label="Grandfather" value={data.grandfatherName}/>
            <R label="Native Place" value={data.nativePlace}/>
            <R label="Siblings" value={siblings} full/>
          </div>
        </div>}
        {(data.languages||data.hobbies) && <div>
          <div style={s.secHead}>Languages & Interests</div>
          <div style={s.grid}>
            <R label="Languages Known" value={data.languages}/>
            <R label="Hobbies" value={data.hobbies}/>
          </div>
        </div>}
        {data.aboutMe && <div>
          <div style={s.secHead}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#292524',margin:0}}>{data.aboutMe}</p>
        </div>}
      </div>
      <div style={s.footer}>
        {data.mobile&&<div style={s.fItem}><span style={s.fLbl}>Mobile</span><span style={s.fVal}>{data.mobile}</span></div>}
        {data.alternateMobile&&<div style={s.fItem}><span style={s.fLbl}>Alt Mobile</span><span style={s.fVal}>{data.alternateMobile}</span></div>}
        {data.email&&<div style={s.fItem}><span style={s.fLbl}>Email</span><span style={s.fVal}>{data.email}</span></div>}
        {data.city&&<div style={s.fItem}><span style={s.fLbl}>City</span><span style={s.fVal}>{`${data.city}${data.state?', '+data.state:''}`}</span></div>}
      </div>
    </div>
  );
}
