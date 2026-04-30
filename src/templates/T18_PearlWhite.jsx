import React from 'react';
import { A4 } from './shared';

export default function T18_PearlWhite({ data }) {
  const siblings = [
    data.brotherCount && `${data.brotherCount} Brother${data.brotherCount>1?'s':''}${data.brotherMarried?` (${data.brotherMarried} Married)`:''}`,
    data.sisterCount && `${data.sisterCount} Sister${data.sisterCount>1?'s':''}${data.sisterMarried?` (${data.sisterMarried} Married)`:''}`
  ].filter(Boolean).join(', ');
  const hasPersonal = data.dateOfBirth||data.age||data.placeOfBirth||data.height||data.bloodGroup||data.maritalStatus;
  const hasCareer = data.education||data.occupation||data.company||data.monthlyIncome;
  const hasFamily = data.fatherName||data.motherName||data.grandfatherName||data.nativePlace||siblings;

  const s = {
    page: {...A4, display:'flex', flexDirection:'column', backgroundColor:'#ffffff', fontFamily:"'Playfair Display',serif", overflow:'hidden'},
    header: {textAlign:'center', padding:'32px 55px 20px', borderBottom:'3px double #e5e7eb', flexShrink:0},
    photoBox: {width:'110px', height:'140px', borderRadius:'50%', overflow:'hidden', border:'4px solid #d1d5db', margin:'0 auto 18px', boxShadow:'0 4px 15px rgba(0,0,0,0.1)', flexShrink:0},
    photo: {width:'100%', height:'100%', objectFit:'cover'},
    name: {fontSize:'34px', fontWeight:'bold', color:'#111827', margin:'0 0 6px', textTransform:'uppercase', letterSpacing:'4px'},
    profession: {fontSize:'16px', color:'#6b7280', margin:0, fontStyle:'italic'},
    body: {flex:1, padding:'25px 55px', display:'flex', flexDirection:'column', justifyContent:'center', gap:'18px'},
    secTitle: {fontSize:'14px', fontWeight:'bold', color:'#374151', textTransform:'uppercase', letterSpacing:'3px', textAlign:'center', borderBottom:'1px solid #e5e7eb', paddingBottom:'6px', marginBottom:'10px'},
    table: {width:'100%', borderCollapse:'collapse'},
    td1: {width:'40%', padding:'6px 0', fontWeight:'700', color:'#6b7280', fontSize:'14px', verticalAlign:'top'},
    td2: {padding:'6px 0', color:'#111827', fontSize:'15px', verticalAlign:'top'},
    footer: {borderTop:'3px double #e5e7eb', padding:'14px 55px', display:'flex', justifyContent:'center', gap:'50px', flexShrink:0},
    fItem: {textAlign:'center'},
    fLbl: {fontSize:'11px', color:'#9ca3af', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px'},
    fVal: {fontSize:'14px', color:'#374151', fontWeight:'700'},
  };

  const Row = ({label,value}) => value ? (
    <tr><td style={s.td1}>{label}</td><td style={s.td2}>: {value}</td></tr>
  ) : null;

  return (
    <div style={s.page}>
      <div style={s.header}>
        {data.photo&&<div style={s.photoBox}><img src={data.photo} alt="" style={s.photo}/></div>}
        <h1 style={s.name}>{data.fullName||'YOUR NAME'}</h1>
        <p style={s.profession}>{data.occupation||'Professional'}</p>
      </div>
      <div style={s.body}>
        {hasPersonal&&<div><div style={s.secTitle}>Personal Details</div>
          <table style={s.table}><tbody>
            <Row label="Date of Birth" value={data.dateOfBirth}/>
            <Row label="Age" value={data.age}/>
            <Row label="Birth Place" value={data.placeOfBirth}/>
            <Row label="Height" value={data.height}/>
            <Row label="Blood Group" value={data.bloodGroup}/>
            <Row label="Marital Status" value={data.maritalStatus}/>
          </tbody></table>
        </div>}
        {hasCareer&&<div><div style={s.secTitle}>Education & Career</div>
          <table style={s.table}><tbody>
            <Row label="Education" value={data.education}/>
            <Row label="Specialization" value={data.additionalQualification}/>
            <Row label="Occupation" value={data.occupation}/>
            <Row label="Company" value={data.company}/>
            <Row label="Monthly Income" value={data.monthlyIncome}/>
          </tbody></table>
        </div>}
        {hasFamily&&<div><div style={s.secTitle}>Family Profile</div>
          <table style={s.table}><tbody>
            <Row label="Father" value={data.fatherName?`${data.fatherName} (${data.fatherOccupation||'N/A'})`:''} />
            <Row label="Mother" value={data.motherName?`${data.motherName} (${data.motherOccupation||'N/A'})`:''} />
            <Row label="Grandfather" value={data.grandfatherName}/>
            <Row label="Native Place" value={data.nativePlace}/>
            <Row label="Siblings" value={siblings}/>
          </tbody></table>
        </div>}
        {(data.languages||data.hobbies||data.address)&&<div><div style={s.secTitle}>Extras & Address</div>
          <table style={s.table}><tbody>
            <Row label="Languages" value={data.languages}/>
            <Row label="Hobbies" value={data.hobbies}/>
            <Row label="Address" value={`${data.address||''} ${data.city||''} ${data.state||''} ${data.pincode||''}`.trim()}/>
          </tbody></table>
        </div>}
        {data.aboutMe&&<div><div style={s.secTitle}>About Me</div>
          <p style={{fontSize:'15px',lineHeight:'1.7',color:'#374151',textAlign:'center',margin:0,fontStyle:'italic'}}>{data.aboutMe}</p>
        </div>}
      </div>
      <div style={s.footer}>
        {data.mobile&&<div style={s.fItem}><div style={s.fLbl}>Mobile</div><div style={s.fVal}>{data.mobile}</div></div>}
        {data.alternateMobile&&<div style={s.fItem}><div style={s.fLbl}>Alt Mobile</div><div style={s.fVal}>{data.alternateMobile}</div></div>}
        {data.email&&<div style={s.fItem}><div style={s.fLbl}>Email</div><div style={s.fVal}>{data.email}</div></div>}
        {data.city&&<div style={s.fItem}><div style={s.fLbl}>City</div><div style={s.fVal}>{data.city}</div></div>}
      </div>
    </div>
  );
}
