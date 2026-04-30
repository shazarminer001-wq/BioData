import { useData } from '../context/DataContext';
import { TEMPLATES } from '../templates';

export default function TemplatePanel() {
  const { data, updateField } = useData();

  return (
    <div className="template-panel">
      <div className="template-panel-header">
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>🎨 Templates</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{TEMPLATES.length} designs available</div>
      </div>
      <div className="template-panel-body">
        {TEMPLATES.map((tpl, i) => {
          const selected = data.selectedTemplate === i;
          const Comp = tpl.component;
          const sampleData = {
            fullName: data.fullName || 'Your Name',
            age: data.age || '26',
            height: data.height || "5'4\"",
            education: data.education || 'B.E. Computer',
            occupation: data.occupation || 'Software Engineer',
            religion: data.religion || 'Hindu',
            caste: data.caste || 'Brahmin',
            fatherName: data.fatherName || 'Father Name',
            motherName: data.motherName || 'Mother Name',
            city: data.city || 'Pune',
            mobile: data.mobile || '+91 98765 43210',
            photo: data.photo,
            monthlyIncome: data.monthlyIncome || '₹50,000',
            languages: data.languages || 'English, Hindi, Marathi',
            hobbies: data.hobbies || 'Reading, Traveling, Music',
            aboutMe: data.aboutMe || 'I am a simple and down-to-earth person with a positive outlook towards life. I value traditional family values while maintaining a modern perspective.',
          };
          return (
            <div
              key={tpl.id}
              className={`tpl-card${selected ? ' selected' : ''}`}
              onClick={() => updateField('selectedTemplate', i)}
              title={tpl.name}
            >
              <div className="tpl-thumb" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
                <div style={{
                  transform: 'scale(0.24)',
                  transformOrigin: 'top center',
                  width: '793px',
                  height: '1122px',
                  pointerEvents: 'none',
                }}>
                  <Comp data={sampleData} />
                </div>
              </div>
              {selected && <div className="tpl-selected-badge">✓</div>}
              <div className="tpl-name">{tpl.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
