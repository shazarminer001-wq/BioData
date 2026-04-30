import React from 'react';
import { A4 } from './shared';

export default function T13_RoseGold({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', backgroundColor:'#fff5f5', fontFamily:"'Playfair Display',serif", overflow:'hidden'},
    header: {background:'linear-gradient(135deg,#be185d,#f43f5e,#fda4af)', padding:'35px 55px', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0},
    nameArea: {},
    name: {fontSize:'34px', fontWeight:'bold', color:'#fff', margin:'0 0 6px', letterSpacing:'1px'},
    tagline: {fontSize:'16px', color:'rgba(255,255,255,0.85)', margin:0, fontStyle:'italic'},
    photoBox: {width:'110px', height:'140px', border:'4px solid rgba(255,255,255,0.5)', borderRadius:'50% 50% 50% 50%/60% 60% 40% 40%', overflow:'hidden', flexShrink:0, boxShadow:'0 8px 25px rgba(190,24,93,0.4)'},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    goldBar: {height:'6px', background:'linear-gradient(90deg,#be185d,#fbbf24,#be185d)', flexShrink:0},
    body: {flex:1, padding:'28px 55px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'20px'},
    secTitle: {fontSize:'15px', fontWeight:'bold', color:'#be185d', textTransform:'uppercase', letterSpacing:'2px', display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px'},
    secLine: {flex:1, height:'1px', background:'linear-gradient(90deg,#fda4af,transparent)'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', rowGap:'10px', columnGap:'30px'},
    row: {display:'flex', fontSize:'15px', lineHeight:'1.5', borderBottom:'1px solid #ffe4e6', paddingBottom:'5px'},
    lbl: {width:'145px', fontWeight:'700', color:'#9f1239', flexShrink:0, fontSize:'14px'},
    val: {flex:1, color:'#1c1917'},
    footer: {background:'linear-gradient(135deg,#9f1239,#be185d)', padding:'15px 55px', display:'flex', gap:'40px', flexShrink:0},
    fLbl: {fontSize:'11px', color:'#fda4af', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px'},
    fVal: {fontSize:'14px', color:'#fff', fontWeight:'700'},
  };

  const R = ({label,value,full=false}) => value ? (
    <div style={{...s.row, gridColumn:full?'1/-1':'auto'}}>
      <span style={s.lbl}>{label}</span><span style={s.val}>: {value}</span>
    </div>
  ) : null;

  const SecTitle = ({children}) => (
    <div style={s.secTitle}>{children}<div style={s.secLine}/></div>
  );

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.nameArea}>
          <h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1>
          <p style={s.tagline}>{data.occupation||'Professional'}</p>
        </div>
        {data.photo && <div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
      </div>
      <div style={s.goldBar}/>
      <div style={s.body}>
        {hasPersonal && <div>
          <SecTitle>Personal Profile</SecTitle>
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
          <SecTitle>Career & Education</SecTitle>
          <div style={s.grid}>
            <R label="Education" value={data.education} full/>
            <R label="Specialization" value={data.additionalQualification} full/>
            <R label="Occupation" value={data.occupation}/>
            <R label="Company" value={data.company}/>
            <R label="Monthly Income" value={data.monthlyIncome}/>
          </div>
        </div>}
        {hasFamily && <div>
          <SecTitle>Family Details</SecTitle>
          <div style={s.grid}>
            <R label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
            <R label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
            <R label="Grandfather" value={data.grandfatherName}/>
            <R label="Native Place" value={data.nativePlace}/>
            <R label="Siblings" value={siblings} full/>
          </div>
        </div>}
        {(data.languages||data.hobbies||data.aboutMe) && <div>
          <SecTitle>About & Extras</SecTitle>
          <div style={s.grid}>
            <R label="Languages" value={data.languages}/>
            <R label="Hobbies" value={data.hobbies}/>
            <R label="Address" value={`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()} full/>
          </div>
          {data.aboutMe && <p style={{fontSize:'15px',lineHeight:'1.7',color:'#44403c',marginTop:'10px',fontStyle:'italic'}}>{data.aboutMe}</p>}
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
