import React from 'react';
import { A4 } from './shared';

export default function T14_ForestSage({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');

  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', backgroundColor:'#f0fdf4', fontFamily:"'Inter',sans-serif", overflow:'hidden'},
    sidebar: {width:'250px', background:'linear-gradient(180deg,#14532d,#166534)', padding:'30px 22px', display:'flex', flexDirection:'column', gap:'20px', flexShrink:0},
    photoCircle: {width:'110px', height:'140px', borderRadius:'10px', overflow:'hidden', border:'4px solid #4ade80', margin:'0 auto', boxShadow:'0 0 20px rgba(74,222,128,0.3)', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    sName: {fontSize:'20px', fontWeight:'900', color:'#f0fdf4', textAlign:'center', margin:'0 0 4px', textTransform:'uppercase'},
    sProf: {fontSize:'12px', color:'#86efac', textAlign:'center', textTransform:'uppercase', letterSpacing:'1.5px'},
    sSecTitle: {fontSize:'12px', fontWeight:'800', color:'#4ade80', textTransform:'uppercase', letterSpacing:'2px', borderBottom:'1px solid rgba(74,222,128,0.3)', paddingBottom:'5px', marginBottom:'8px'},
    sItem: {marginBottom:'7px'},
    sLbl: {fontSize:'11px', color:'#86efac', textTransform:'uppercase', letterSpacing:'1px'},
    sVal: {fontSize:'14px', color:'#f0fdf4', fontWeight:'600'},
    main: {flex:1, padding:'30px 38px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'20px'},
    mSecTitle: {fontSize:'15px', fontWeight:'800', color:'#14532d', textTransform:'uppercase', letterSpacing:'1.5px', borderBottom:'2px solid #4ade80', paddingBottom:'5px', marginBottom:'12px'},
    grid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'},
    row: {display:'flex', flexDirection:'column', gap:'2px'},
    rLbl: {fontSize:'11px', color:'#15803d', fontWeight:'700', textTransform:'uppercase', letterSpacing:'1px'},
    rVal: {fontSize:'15px', color:'#1c1917', fontWeight:'600'},
  };

  const SItem = ({label,value}) => value ? (
    <div style={s.sItem}><div style={s.sLbl}>{label}</div><div style={s.sVal}>{value}</div></div>
  ) : null;

  const MRow = ({label,value,full=false}) => value ? (
    <div style={{...s.row,gridColumn:full?'1/-1':'auto'}}>
      <span style={s.rLbl}>{label}</span><span style={s.rVal}>{value}</span>
    </div>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.sidebar}>
        {data.photo&&<div style={s.photoCircle}><img src={data.photo} alt="" style={s.photo}/></div>}
        <div><div style={s.sName}>{data.fullName||'YOUR NAME'}</div><div style={s.sProf}>{data.occupation||'Professional'}</div></div>
        {hasPersonal&&<div>
          <div style={s.sSecTitle}>Profile</div>
          <SItem label="Date of Birth" value={data.dateOfBirth}/>
          <SItem label="Age" value={data.age}/>
          <SItem label="Height" value={data.height}/>
          <SItem label="Blood Group" value={data.bloodGroup}/>
          <SItem label="Marital Status" value={data.maritalStatus}/>
        </div>}
        <div>
          <div style={s.sSecTitle}>Contact</div>
          <SItem label="Mobile" value={data.mobile}/>
          <SItem label="Alt Mobile" value={data.alternateMobile}/>
          <SItem label="Email" value={data.email}/>
          <SItem label="City" value={`${data.city||''}${data.state?', '+data.state:''}`}/>
        </div>
        {(data.languages||data.hobbies)&&<div>
          <div style={s.sSecTitle}>Interests</div>
          <SItem label="Languages" value={data.languages}/>
          <SItem label="Hobbies" value={data.hobbies}/>
        </div>}
      </div>
      <div style={s.main}>
        {hasCareer&&<div>
          <div style={s.mSecTitle}>Education & Career</div>
          <div style={s.grid}>
            <MRow label="Education" value={data.education} full/>
            <MRow label="Specialization" value={data.additionalQualification} full/>
            <MRow label="Occupation" value={data.occupation}/>
            <MRow label="Company" value={data.company}/>
            <MRow label="Monthly Income" value={data.monthlyIncome}/>
            <MRow label="Birth Place" value={data.placeOfBirth}/>
          </div>
        </div>}
        {hasFamily&&<div>
          <div style={s.mSecTitle}>Family Details</div>
          <div style={s.grid}>
            <MRow label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} full/>
            <MRow label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} full/>
            <MRow label="Grandfather" value={data.grandfatherName}/>
            <MRow label="Native Place" value={data.nativePlace}/>
            <MRow label="Siblings" value={siblings} full/>
          </div>
        </div>}
        <div>
          <div style={s.mSecTitle}>Address</div>
          <p style={{fontSize:'15px',color:'#374151',lineHeight:'1.6',margin:0}}>{`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()||'Not provided'}</p>
        </div>
        {data.aboutMe&&<div>
          <div style={s.mSecTitle}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#374151',margin:0,borderLeft:'4px solid #4ade80',paddingLeft:'14px'}}>{data.aboutMe}</p>
        </div>}
      </div>
    </div>
  );
}
