import React, { useState } from 'react';
import { templates } from './templates';

const inputCls = "w-full bg-[#0d0d14] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white placeholder-[#3a3a4a] outline-none focus:border-violet-500 transition-all text-sm";
const labelCls = "text-xs text-[#6b6b8a] mb-2 block font-medium uppercase tracking-wider";

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [generatedHTML, setGeneratedHTML] = useState('');
  const [previewMode, setPreviewMode] = useState('desktop');
  const [formData, setFormData] = useState({
    name: '', role: '', location: '', bio: '',
    github: '', linkedin: '', email: '',
    skills: [], education: '', projects: []
  });

  const updateField = (field, value) =>
    setFormData(prev => ({ ...prev, [field]: value }));

  const generate = () => {
    if (!selectedTemplate) return;
    const tmpl = templates.find(t => t.id === selectedTemplate);
    const html = tmpl.generate(formData);
    setGeneratedHTML(html);
    setStep(5);
  };

  const download = () => {
    const blob = new Blob([generatedHTML], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${formData.name.replace(/\s+/g, '-').toLowerCase() || 'portfolio'}.html`;
    a.click();
  };

  const restart = () => {
    setStep(1);
    setSelectedTemplate(null);
    setGeneratedHTML('');
    setFormData({ name: '', role: '', location: '', bio: '', github: '', linkedin: '', email: '', skills: [], education: '', projects: [] });
  };

  const stepLabels = ['Template', 'About You', 'Skills', 'Projects', 'Preview'];

  return (
    <div className="min-h-screen text-white" style={{ background: '#07070f' }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,0.08),transparent 70%)', top: -200, left: -200 }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(236,72,153,0.05),transparent 70%)', bottom: 0, right: 0 }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        {/* Header */}
        <header style={{ borderBottom: '1px solid #1a1a2e', background: 'rgba(7,7,15,0.92)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 50 }}>
          <div style={{ maxWidth: 1000, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#7c3aed,#ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✦</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, background: 'linear-gradient(90deg,#fff,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>PortfolioForge</div>
                <div style={{ fontSize: 11, color: '#3a3a5a' }}>Build your dev portfolio in minutes · No AI needed</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#3a3a5a' }}>
              <span style={{ color: '#10b981' }}>●</span> 12 Templates · 100% Free
            </div>
          </div>
        </header>

        {/* Step indicator */}
        <div style={{ borderBottom: '1px solid #1a1a2e', background: 'rgba(7,7,15,0.7)', padding: '12px 24px' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', alignItems: 'center' }}>
            {stepLabels.map((s, i) => {
              const n = i + 1;
              const active = step === n;
              const done = step > n;
              return (
                <React.Fragment key={n}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700, transition: 'all 0.3s',
                      background: done ? '#10b981' : active ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#1a1a2e',
                      color: done || active ? '#fff' : '#4a4a6a',
                      boxShadow: active ? '0 0 16px rgba(124,58,237,0.4)' : 'none'
                    }}>{done ? '✓' : n}</div>
                    <span style={{ fontSize: 12, color: active ? '#fff' : done ? '#10b981' : '#4a4a6a', fontWeight: active ? 600 : 400 }}>{s}</span>
                  </div>
                  {i < stepLabels.length - 1 && (
                    <div style={{ flex: 1, height: 1, margin: '0 10px', background: done ? '#10b981' : '#1a1a2e', transition: 'background 0.3s' }} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>

          {/* STEP 1: Template */}
          {step === 1 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: 36 }}>
                <div style={{ display: 'inline-block', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', padding: '4px 14px', borderRadius: 50, fontSize: 12, fontWeight: 600, marginBottom: 14 }}>Step 1 of 5</div>
                <h1 style={{ fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, marginBottom: 10, background: 'linear-gradient(135deg,#fff,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Choose Your Style</h1>
                <p style={{ color: '#4a4a6a', fontSize: 15 }}>12 professionally designed templates. Pick the one that fits your vibe.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 18 }}>
                {templates.map(t => (
                  <div key={t.id} onClick={() => setSelectedTemplate(t.id)} style={{
                    background: selectedTemplate === t.id ? 'rgba(124,58,237,0.08)' : '#0d0d14',
                    border: selectedTemplate === t.id ? '2px solid #7c3aed' : '1px solid #1a1a2e',
                    borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s',
                    transform: selectedTemplate === t.id ? 'translateY(-4px)' : 'none',
                    boxShadow: selectedTemplate === t.id ? '0 12px 40px rgba(124,58,237,0.2)' : 'none'
                  }}>
                    <div style={{ height: 72, background: t.swatch || 'linear-gradient(135deg,#1a0a3a,#0a1628)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                      <span style={{ fontSize: 26 }}>{t.emoji || '🎨'}</span>
                      {selectedTemplate === t.id && (
                        <div style={{ position: 'absolute', top: 8, right: 8, background: '#7c3aed', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#fff' }}>✓</div>
                      )}
                    </div>
                    <div style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: '#4a4a6a', lineHeight: 1.5 }}>{t.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
                <button onClick={() => selectedTemplate && setStep(2)} disabled={!selectedTemplate} style={{
                  background: selectedTemplate ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#1a1a2e',
                  color: selectedTemplate ? '#fff' : '#4a4a6a', border: 'none', padding: '12px 32px', borderRadius: 12,
                  fontWeight: 700, fontSize: 15, cursor: selectedTemplate ? 'pointer' : 'not-allowed', fontFamily: 'inherit',
                  boxShadow: selectedTemplate ? '0 4px 20px rgba(124,58,237,0.3)' : 'none', transition: 'all 0.2s'
                }}>Next → About You</button>
              </div>
            </div>
          )}

          {/* STEP 2: About */}
          {step === 2 && (
            <div>
              <StepHeader title="About You" sub="Tell us who you are. A few sentences is perfect." step={2} />
              <div style={{ background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 16, padding: 28, marginBottom: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <Field label="Full Name *"><input type="text" value={formData.name} onChange={e => updateField('name', e.target.value)} placeholder="John Pork" className={inputCls} /></Field>
                  <Field label="Role / Title *"><input type="text" value={formData.role} onChange={e => updateField('role', e.target.value)} placeholder="Software Engineer Intern" className={inputCls} /></Field>
                </div>
                <Field label="Location"><input type="text" value={formData.location} onChange={e => updateField('location', e.target.value)} placeholder="Colombo, Sri Lanka" className={inputCls} /></Field>
                <Field label="Bio *">
                  <textarea value={formData.bio} onChange={e => updateField('bio', e.target.value)} placeholder="Write a short bio — who you are, what you do, what drives you..." rows={4} className={inputCls} style={{ resize: 'none' }} />
                </Field>
                <div style={{ borderTop: '1px solid #1a1a2e', paddingTop: 18, marginTop: 4 }}>
                  <div style={{ fontSize: 11, color: '#6b6b8a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Links</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                    <Field label="GitHub"><input type="text" value={formData.github} onChange={e => updateField('github', e.target.value)} placeholder="github.com/username" className={inputCls} /></Field>
                    <Field label="LinkedIn"><input type="text" value={formData.linkedin} onChange={e => updateField('linkedin', e.target.value)} placeholder="linkedin.com/in/name" className={inputCls} /></Field>
                    <Field label="Email"><input type="text" value={formData.email} onChange={e => updateField('email', e.target.value)} placeholder="you@email.com" className={inputCls} /></Field>
                  </div>
                </div>
              </div>
              <NavRow onBack={() => setStep(1)} onNext={() => setStep(3)} nextLabel="Next → Skills" disabled={!formData.name || !formData.role} />
            </div>
          )}

          {/* STEP 3: Skills */}
          {step === 3 && (
            <div>
              <StepHeader title="Skills & Education" sub="Type a skill and press Enter to add it." step={3} />
              <div style={{ background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 16, padding: 28, marginBottom: 20 }}>
                <Field label="Technical Skills — press Enter to add">
                  <div onClick={() => document.getElementById('skill-input').focus()} style={{
                    minHeight: 56, background: '#07070f', border: '1px solid #1e1e2e', borderRadius: 12,
                    padding: '10px 14px', display: 'flex', flexWrap: 'wrap', gap: 8, cursor: 'text'
                  }}>
                    {formData.skills.map((skill, i) => (
                      <span key={i} style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa', padding: '4px 12px', borderRadius: 8, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {skill}
                        <button onClick={() => updateField('skills', formData.skills.filter((_, idx) => idx !== i))} style={{ background: 'none', border: 'none', color: '#6b6b8a', cursor: 'pointer', fontSize: 14, lineHeight: 1 }}>×</button>
                      </span>
                    ))}
                    <input id="skill-input" type="text" placeholder={formData.skills.length === 0 ? "React, Python, Git..." : ""}
                      style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 14, flex: 1, minWidth: 120 }}
                      onKeyDown={e => {
                        if ((e.key === 'Enter' || e.key === ',') && e.target.value.trim()) {
                          e.preventDefault();
                          const val = e.target.value.trim().replace(/,$/, '');
                          if (val && !formData.skills.includes(val)) updateField('skills', [...formData.skills, val]);
                          e.target.value = '';
                        }
                      }} />
                  </div>
                  {formData.skills.length > 0 && <div style={{ fontSize: 11, color: '#4a4a6a', marginTop: 6 }}>{formData.skills.length} skills added</div>}
                </Field>
                <Field label="Education"><input type="text" value={formData.education} onChange={e => updateField('education', e.target.value)} placeholder="BSc Software Engineering, University of XYZ (2022–2026)" className={inputCls} /></Field>
                <div style={{ marginTop: 4 }}>
                  <div style={{ fontSize: 11, color: '#4a4a6a', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Quick add</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {['React', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'MongoDB', 'Git', 'Tailwind CSS', 'Express', 'SQL', 'Docker', 'AWS'].filter(s => !formData.skills.includes(s)).map(s => (
                      <button key={s} onClick={() => updateField('skills', [...formData.skills, s])} style={{ background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#6b6b8a', padding: '4px 12px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>+ {s}</button>
                    ))}
                  </div>
                </div>
              </div>
              <NavRow onBack={() => setStep(2)} onNext={() => setStep(4)} nextLabel="Next → Projects" />
            </div>
          )}

          {/* STEP 4: Projects */}
          {step === 4 && (
            <div>
              <StepHeader title="Your Projects" sub="Add the projects you're most proud of. Your words, no AI." step={4} />
              {formData.projects.map((project, i) => (
                <div key={i} style={{ background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 16, padding: 22, marginBottom: 16, position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#7c3aed' }}>Project {i + 1}</div>
                    <button onClick={() => updateField('projects', formData.projects.filter((_, idx) => idx !== i))} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '4px 12px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>✕ Remove</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <Field label="Project Name *"><input type="text" value={project.name} onChange={e => { const u = [...formData.projects]; u[i].name = e.target.value; updateField('projects', u); }} placeholder="TaskFlow" className={inputCls} /></Field>
                    <Field label="Tech Used"><input type="text" value={project.tech} onChange={e => { const u = [...formData.projects]; u[i].tech = e.target.value; updateField('projects', u); }} placeholder="React, Node.js, MongoDB" className={inputCls} /></Field>
                  </div>
                  <Field label="Description"><textarea value={project.desc} onChange={e => { const u = [...formData.projects]; u[i].desc = e.target.value; updateField('projects', u); }} placeholder="What does it do? What did you build? What problem does it solve?" rows={3} className={inputCls} style={{ resize: 'none' }} /></Field>
                  <Field label="Link (optional)"><input type="text" value={project.link} onChange={e => { const u = [...formData.projects]; u[i].link = e.target.value; updateField('projects', u); }} placeholder="github.com/username/repo" className={inputCls} /></Field>
                </div>
              ))}
              <button onClick={() => updateField('projects', [...formData.projects, { name: '', desc: '', tech: '', link: '' }])} style={{ width: '100%', border: '1px dashed #2a2a3e', borderRadius: 14, padding: '14px', color: '#4a4a6a', background: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 24, fontFamily: 'inherit', transition: 'all 0.2s' }}>
                ＋ Add Project
              </button>
              <NavRow onBack={() => setStep(3)} onNext={generate} nextLabel="✦ Build My Portfolio" />
            </div>
          )}

          {/* STEP 5: Preview */}
          {step === 5 && generatedHTML && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>✦ Your Portfolio is Ready!</h2>
                  <p style={{ fontSize: 14, color: '#4a4a6a' }}>Download and open in any browser. Host it anywhere for free.</p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 10, display: 'flex', overflow: 'hidden' }}>
                    {['desktop', 'mobile'].map(m => (
                      <button key={m} onClick={() => setPreviewMode(m)} style={{ padding: '8px 16px', background: previewMode === m ? '#7c3aed' : 'transparent', color: previewMode === m ? '#fff' : '#4a4a6a', border: 'none', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', transition: 'all 0.2s' }}>
                        {m === 'desktop' ? '🖥 Desktop' : '📱 Mobile'}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => { setStep(1); setSelectedTemplate(null); setGeneratedHTML(''); }} style={{ background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#6b6b8a', padding: '8px 16px', borderRadius: 10, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>← Change Template</button>
                  <button onClick={restart} style={{ background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#6b6b8a', padding: '8px 16px', borderRadius: 10, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>Start Over</button>
                  <button onClick={download} style={{ background: 'linear-gradient(135deg,#10b981,#0ea5e9)', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>⬇ Download</button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', padding: '3px 12px', borderRadius: 50, fontSize: 11 }}>
                  Template: {templates.find(t => t.id === selectedTemplate)?.name}
                </div>
              </div>

              <div style={{ background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 16, overflow: 'hidden', display: 'flex', justifyContent: 'center', padding: previewMode === 'mobile' ? 24 : 0 }}>
                <iframe srcDoc={generatedHTML} title="Portfolio Preview" style={{
                  border: 'none', display: 'block', height: 680, borderRadius: previewMode === 'mobile' ? 16 : 0,
                  width: previewMode === 'mobile' ? 375 : '100%',
                  boxShadow: previewMode === 'mobile' ? '0 20px 60px rgba(0,0,0,0.5)' : 'none', transition: 'all 0.3s'
                }} />
              </div>

              <div style={{ marginTop: 14, padding: 18, background: '#0d0d14', border: '1px solid #1e1e2e', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ fontSize: 13, color: '#4a4a6a' }}>
                  💡 <strong style={{ color: '#6b6b8a' }}>Pro tip:</strong> Upload this to <strong style={{ color: '#a78bfa' }}>Netlify</strong> or <strong style={{ color: '#a78bfa' }}>GitHub Pages</strong> for a free live URL to put on your CV!
                </div>
                <button onClick={download} style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>⬇ Download portfolio.html</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function StepHeader({ title, sub, step }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: 'inline-block', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', padding: '3px 12px', borderRadius: 50, fontSize: 11, fontWeight: 600, marginBottom: 10 }}>Step {step} of 5</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>{title}</h2>
      <p style={{ fontSize: 14, color: '#4a4a6a' }}>{sub}</p>
    </div>
  );
}

function NavRow({ onBack, onNext, nextLabel, disabled }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <button onClick={onBack} style={{ background: '#0d0d14', border: '1px solid #1e1e2e', color: '#6b6b8a', padding: '11px 24px', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>← Back</button>
      <button onClick={onNext} disabled={disabled} style={{
        background: disabled ? '#1a1a2e' : 'linear-gradient(135deg,#7c3aed,#ec4899)',
        color: disabled ? '#4a4a6a' : '#fff', border: 'none', padding: '11px 28px', borderRadius: 12,
        fontSize: 14, fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
        boxShadow: disabled ? 'none' : '0 4px 20px rgba(124,58,237,0.3)', transition: 'all 0.2s'
      }}>{nextLabel || 'Next →'}</button>
    </div>
  );
}
