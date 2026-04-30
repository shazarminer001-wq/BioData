import { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import toast from 'react-hot-toast';

const TABS = [
  { id: 'personal', label: '👤 Personal', icon: '👤' },
  { id: 'education', label: '🎓 Education', icon: '🎓' },
  { id: 'family',    label: '👨‍👩‍👧 Family',    icon: '👨‍👩‍👧' },
  { id: 'contact',   label: '📞 Contact',   icon: '📞' },
  { id: 'about',     label: '✨ About',     icon: '✨' },
];

const HEIGHTS = ["4'6\"","4'7\"","4'8\"","4'9\"","4'10\"","4'11\"","5'0\"","5'1\"","5'2\"","5'3\"","5'4\"","5'5\"","5'6\"","5'7\"","5'8\"","5'9\"","5'10\"","5'11\"","6'0\"","6'1\"","6'2\"","6'3\"","6'4\""];
const BLOOD  = ['A+','A−','B+','B−','AB+','AB−','O+','O−'];


export default function FormPanel() {
  const { data, updateField, resetData } = useData();
  const [activeTab, setActiveTab] = useState('personal');
  const photoRef = useRef();

  const filled = countFilled(data);
  const total  = 21;
  const pct    = Math.round((filled / total) * 100);



  const handlePhoto = e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Photo must be under 5 MB'); return; }
    const reader = new FileReader();
    reader.onload = ev => updateField('photo', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    if (window.confirm('Reset all fields? This cannot be undone.')) {
      resetData();
      toast.success('Form cleared');
    }
  };

  return (
    <div className="form-panel">
      {/* Header */}
      <div className="form-panel-header">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
          <span style={{ fontWeight:700, fontSize:14 }}>📝 Form</span>
          <button className="btn btn-ghost btn-sm" onClick={handleReset} style={{ fontSize:12, color:'var(--text-muted)' }}>↺ Reset</button>
        </div>
        {/* Progress */}
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, fontSize:12, color:'var(--text-secondary)' }}>
          <span>Completion</span><span style={{ fontWeight:700, color: pct===100 ? 'var(--success)' : 'var(--accent)' }}>{pct}%</span>
        </div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width:`${pct}%` }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding:'10px 14px 0', flexShrink:0 }}>
        <div style={{ display:'flex', gap:4, flexWrap:'wrap' }}>
          {TABS.map(t => (
            <button key={t.id} className={`tab-btn${activeTab===t.id?' active':''}`}
              style={{ flex:'none', fontSize:11, padding:'6px 10px' }}
              onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="form-panel-body">
        {activeTab === 'personal' && (
          <>
            {/* Photo Upload */}
            <div className="form-group">
              <label className="form-label">📸 Photo</label>
              {data.photo ? (
                <div style={{ textAlign:'center' }}>
                  <div className="photo-preview-wrap">
                    <img src={data.photo} alt="bio" className="photo-preview-img" />
                    <button className="photo-remove-btn" onClick={() => updateField('photo', null)}>✕</button>
                  </div>
                </div>
              ) : (
                <div className="photo-upload-area" onClick={() => photoRef.current?.click()}>
                  <input ref={photoRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display:'none' }} />
                  <div style={{ fontSize:28 }}>📷</div>
                  <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:4 }}>Click to upload photo</div>
                  <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>JPG, PNG up to 5 MB</div>
                </div>
              )}
            </div>

            <div className="section-title">Personal Information</div>
            <div className="form-section-block">
              <F label="Full Name *" id="fullName" placeholder="e.g. Priya Sharma" />
              <F label="Date of Birth" id="dateOfBirth" type="date" />
              <div className="grid-2">
                <F label="Age" id="age" placeholder="e.g. 26" />
                <F label="Height" id="height" options={HEIGHTS} />
              </div>
              <F label="Blood Group" id="bloodGroup" options={BLOOD} />
              <F label="Place of Birth" id="placeOfBirth" placeholder="e.g. Pune, Maharashtra" />
              <F label="Marital Status" id="maritalStatus" options={['Never Married','Divorced','Widowed','Awaiting Divorce']} />
            </div>


          </>
        )}

        {activeTab === 'education' && (
          <>
            <div className="section-title">Education & Career</div>
            <div className="form-section-block">
              <F label="Highest Qualification *" id="education" placeholder="e.g. M.Sc. Computer Science" />
              <F label="Additional Qualification" id="additionalQualification" placeholder="e.g. MBA, CA, B.Ed." />
              <F label="Occupation *" id="occupation" placeholder="e.g. Software Engineer" />
              <F label="Company / Institute" id="company" placeholder="e.g. TCS, Infosys" />
              <F label="Monthly Income (₹)" id="monthlyIncome" placeholder="e.g. ₹75,000" />
            </div>
          </>
        )}

        {activeTab === 'family' && (
          <>
            <div className="section-title">Family Details</div>
            <div className="form-section-block">
              <F label="Father's Name *" id="fatherName" placeholder="e.g. Rajesh Sharma" />
              <F label="Father's Occupation" id="fatherOccupation" placeholder="e.g. Retired Govt. Officer" />
              <F label="Mother's Name *" id="motherName" placeholder="e.g. Sunita Sharma" />
              <F label="Mother's Occupation" id="motherOccupation" placeholder="e.g. Homemaker" />
              <F label="Grandfather's Name" id="grandfatherName" placeholder="e.g. Late Ram Prasad Sharma" />
              <F label="Native Place" id="nativePlace" placeholder="e.g. Nagpur, Maharashtra" />
              <div className="grid-2">
                <F label="Brothers" id="brotherCount" placeholder="e.g. 1" />
                <F label="Brothers Married" id="brotherMarried" placeholder="e.g. 1" />
              </div>
              <div className="grid-2">
                <F label="Sisters" id="sisterCount" placeholder="e.g. 2" />
                <F label="Sisters Married" id="sisterMarried" placeholder="e.g. 1" />
              </div>
            </div>
          </>
        )}

        {activeTab === 'contact' && (
          <>
            <div className="section-title">Contact Information</div>
            <div className="form-section-block">
              <F label="Mobile Number *" id="mobile" type="tel" placeholder="e.g. +91 98765 43210" />
              <F label="Alternate Mobile" id="alternateMobile" type="tel" placeholder="e.g. +91 87654 32109" />
              <F label="Email Address" id="email" type="email" placeholder="e.g. priya@email.com" />
              <F label="City *" id="city" placeholder="e.g. Pune" />
              <F label="State" id="state" placeholder="e.g. Maharashtra" />
              <F label="PIN Code" id="pincode" placeholder="e.g. 411001" />
              <F label="Full Address" id="address" type="textarea" rows={3} placeholder="Door No., Street, Area..." />
            </div>
          </>
        )}

        {activeTab === 'about' && (
          <>
            <div className="section-title">About Me</div>
            <div className="form-section-block">
              <F label="Hobbies & Interests" id="hobbies" placeholder="e.g. Reading, Cooking, Travel" />
              <F label="Languages Known" id="languages" placeholder="e.g. Marathi, Hindi, English" />
              <F label="About Me / Self Description" id="aboutMe" type="textarea" rows={5}
                placeholder="Write a few lines about your personality, values, and expectations..." />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const F = ({ label, id, type='text', placeholder='', options=null, rows=3 }) => {
  const { data, updateField } = useData();

  const handleChange = (e) => {
    const val = e.target.value;
    updateField(id, val);

    if (id === 'dateOfBirth' && val) {
      const birthDate = new Date(val);
      if (!isNaN(birthDate.getTime())) {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age >= 0) {
          updateField('age', age.toString());
        }
      }
    }
  };

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      {options ? (
        <select id={id} className="form-select" value={data[id] || ''} onChange={handleChange}>
          <option value="">Select…</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea id={id} className="form-textarea" rows={rows} placeholder={placeholder}
          value={data[id] || ''} onChange={handleChange} />
      ) : (
        <input id={id} type={type} className="form-input" placeholder={placeholder}
          value={data[id] || ''} onChange={handleChange} />
      )}
    </div>
  );
};

function countFilled(d) {
  const keys = ['fullName','dateOfBirth','age','height','bloodGroup',
    'education','occupation','monthlyIncome','fatherName','motherName','brotherCount','sisterCount',
    'mobile','email','city','state','address','hobbies','languages','aboutMe','photo'];
  return keys.filter(k => d[k] && d[k] !== '').length;
}
