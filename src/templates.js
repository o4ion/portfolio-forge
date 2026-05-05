export const templates = [
  {
    id: 1,
    name: "Midnight Hacker",
    description: "Dark terminal-inspired with neon green accents",
    emoji: "💻",
    swatch: "linear-gradient(135deg,#050a05,#0d1a0d)",
    preview: "bg-black border-green-400",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name} — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;700;800&display=swap" rel="stylesheet"/>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--green:#00ff88;--green2:#00cc66;--bg:#050a05;--surface:#0d1a0d;--border:#1a3a1a;--text:#e0ffe0;--muted:#5a8a5a}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'JetBrains Mono',monospace;line-height:1.7;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,255,136,0.015) 2px,rgba(0,255,136,0.015) 4px);pointer-events:none;z-index:0}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(5,10,5,0.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);padding:16px 40px;display:flex;justify-content:space-between;align-items:center}
.nav-logo{color:var(--green);font-weight:700;font-size:18px}
.nav-logo span{color:var(--muted)}
.nav-links{display:flex;gap:32px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:13px;transition:color 0.2s}
.nav-links a:hover{color:var(--green)}
section{padding:100px 40px;max-width:900px;margin:0 auto;position:relative;z-index:1}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding-top:80px}
.hero-tag{color:var(--green);font-size:13px;margin-bottom:16px;letter-spacing:0.1em}
.hero h1{font-family:'Syne',sans-serif;font-size:clamp(48px,8vw,80px);font-weight:800;line-height:1;margin-bottom:16px;color:#fff}
.hero h1 span{color:var(--green)}
.hero-role{font-size:20px;color:var(--muted);margin-bottom:24px}
.hero-bio{font-size:15px;color:var(--text);max-width:560px;margin-bottom:40px;opacity:0.8}
.btn{display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid var(--green);color:var(--green);padding:12px 28px;border-radius:4px;text-decoration:none;font-family:inherit;font-size:14px;cursor:pointer;transition:all 0.2s}
.btn:hover{background:var(--green);color:#000}
.btn-row{display:flex;gap:16px;flex-wrap:wrap}
.section-label{color:var(--green);font-size:12px;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:8px}
.section-title{font-family:'Syne',sans-serif;font-size:36px;font-weight:800;color:#fff;margin-bottom:40px}
.divider{width:60px;height:2px;background:var(--green);margin:12px 0 40px}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-tag{background:var(--surface);border:1px solid var(--border);color:var(--green);padding:8px 16px;border-radius:4px;font-size:13px;transition:border-color 0.2s}
.skill-tag:hover{border-color:var(--green)}
.edu-box{background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--green);padding:20px 24px;border-radius:4px;margin-top:24px}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:24px}
.project-card{background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:28px;transition:border-color 0.3s,transform 0.2s}
.project-card:hover{border-color:var(--green);transform:translateY(-4px)}
.project-card h3{color:#fff;font-size:18px;font-weight:700;margin-bottom:10px}
.project-card p{color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:16px}
.project-tech{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.tech-badge{background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.2);color:var(--green);padding:3px 10px;border-radius:3px;font-size:11px}
.project-link{color:var(--green);text-decoration:none;font-size:13px}
.project-link:hover{text-decoration:underline}
.contact-box{background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:40px;text-align:center}
.contact-box h2{font-family:'Syne',sans-serif;font-size:32px;color:#fff;margin-bottom:12px}
.contact-box p{color:var(--muted);margin-bottom:32px}
.contact-links{display:flex;justify-content:center;gap:24px;flex-wrap:wrap}
.contact-links a{color:var(--green);text-decoration:none;font-size:14px;border:1px solid var(--border);padding:10px 20px;border-radius:4px;transition:border-color 0.2s}
.contact-links a:hover{border-color:var(--green)}
footer{text-align:center;padding:40px;color:var(--muted);font-size:13px;border-top:1px solid var(--border)}
@media(max-width:600px){nav{padding:16px 20px}.nav-links{gap:16px}section{padding:80px 20px}.projects-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<nav>
  <div class="nav-logo"><span>&gt; </span>${data.name.split(' ')[0].toLowerCase()}<span>.dev</span></div>
  <div class="nav-links">
    <a href="#about">about</a>
    <a href="#skills">skills</a>
    <a href="#projects">projects</a>
    <a href="#contact">contact</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-tag">// hello world</div>
  <h1>I'm <span>${data.name.split(' ')[0]}</span><br/>${data.name.split(' ').slice(1).join(' ')}</h1>
  <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div class="btn-row">
    ${data.github ? `<a href="https://${data.github}" class="btn" target="_blank">→ GitHub</a>` : ''}
    ${data.email ? `<a href="mailto:${data.email}" class="btn">→ Contact</a>` : ''}
  </div>
</section>
<section id="about">
  <div class="section-label">01 // about</div>
  <div class="section-title">About Me</div>
  <div class="divider"></div>
  <p style="color:var(--muted);max-width:640px;font-size:15px">${data.bio}</p>
  ${data.education ? `<div class="edu-box"><div style="color:var(--green);font-size:12px;margin-bottom:4px">EDUCATION</div><div style="color:#fff;font-size:15px">${data.education}</div></div>` : ''}
</section>
<section id="skills">
  <div class="section-label">02 // skills</div>
  <div class="section-title">Tech Stack</div>
  <div class="divider"></div>
  <div class="skills-grid">${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-label">03 // projects</div>
  <div class="section-title">What I've Built</div>
  <div class="divider"></div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">→ View Project</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="section-label">04 // contact</div>
  <div class="contact-box">
    <h2>Let's Connect</h2>
    <p>Open to opportunities, collaborations, and conversations.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}">✉ ${data.email}</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" target="_blank">⌥ GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" target="_blank">in LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>Built with passion · ${data.name} © ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 2,
    name: "Clean Minimal",
    description: "White space, elegant typography, professional",
    emoji: "🤍",
    swatch: "linear-gradient(135deg,#f8f9fa,#e9ecef)",
    preview: "bg-white border-gray-200",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--accent:#1a1a2e;--blue:#4361ee;--text:#1a1a1a;--muted:#6b7280;--border:#e5e7eb;--bg:#fafafa}
body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;line-height:1.7}
html{scroll-behavior:smooth}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(250,250,250,0.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--border);padding:20px 60px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-family:'Playfair Display',serif;font-weight:700;font-size:20px;color:var(--accent)}
.nav-links{display:flex;gap:36px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:14px;transition:color 0.2s}
.nav-links a:hover{color:var(--blue)}
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:100px 60px 60px;max-width:1100px;margin:0 auto;gap:60px}
.hero-left h1{font-family:'Playfair Display',serif;font-size:clamp(40px,6vw,72px);font-weight:900;line-height:1.05;margin-bottom:20px}
.hero-left h1 em{color:var(--blue);font-style:normal}
.hero-role{font-size:18px;color:var(--muted);margin-bottom:20px}
.hero-bio{color:var(--muted);font-size:15px;max-width:440px;margin-bottom:36px}
.hero-right{display:flex;flex-direction:column;gap:16px}
.hero-stat{background:#fff;border:1px solid var(--border);border-radius:12px;padding:20px 24px}
.hero-stat .num{font-family:'Playfair Display',serif;font-size:32px;font-weight:900;color:var(--blue)}
.hero-stat .label{font-size:13px;color:var(--muted)}
.btn-primary{display:inline-block;background:var(--blue);color:#fff;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:500;font-size:15px;transition:all 0.2s}
.btn-primary:hover{background:#3451d1;transform:translateY(-2px)}
.btn-secondary{display:inline-block;background:transparent;color:var(--accent);border:1px solid var(--border);padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:500;font-size:15px;margin-left:12px;transition:all 0.2s}
.btn-secondary:hover{border-color:var(--blue);color:var(--blue)}
section{padding:80px 60px;max-width:1100px;margin:0 auto}
.section-tag{display:inline-block;background:rgba(67,97,238,0.08);color:var(--blue);padding:4px 12px;border-radius:20px;font-size:12px;font-weight:500;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:12px}
.section-title{font-family:'Playfair Display',serif;font-size:42px;font-weight:900;margin-bottom:48px}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px}
.skill-card{background:#fff;border:1px solid var(--border);border-radius:12px;padding:20px;text-align:center;font-size:14px;font-weight:500;transition:all 0.2s}
.skill-card:hover{border-color:var(--blue);box-shadow:0 4px 20px rgba(67,97,238,0.1)}
.edu-card{background:#fff;border:1px solid var(--border);border-radius:12px;padding:28px;margin-top:24px}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:28px}
.project-card{background:#fff;border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:all 0.3s}
.project-card:hover{box-shadow:0 20px 60px rgba(0,0,0,0.08);transform:translateY(-6px)}
.project-header{background:linear-gradient(135deg,var(--blue),#7c3aed);padding:24px;height:80px}
.project-body{padding:24px}
.project-body h3{font-size:18px;font-weight:700;margin-bottom:8px}
.project-body p{color:var(--muted);font-size:14px;margin-bottom:16px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.tech-pill{background:rgba(67,97,238,0.08);color:var(--blue);padding:3px 10px;border-radius:20px;font-size:12px}
.project-link{color:var(--blue);text-decoration:none;font-size:14px;font-weight:500}
.contact-section{background:#fff;border:1px solid var(--border);border-radius:20px;padding:60px;text-align:center}
.contact-section h2{font-family:'Playfair Display',serif;font-size:40px;font-weight:900;margin-bottom:12px}
.contact-section p{color:var(--muted);margin-bottom:40px;font-size:16px}
.contact-grid{display:flex;justify-content:center;gap:20px;flex-wrap:wrap}
.contact-item{background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 28px;text-decoration:none;color:var(--accent);font-size:14px;font-weight:500;transition:all 0.2s}
.contact-item:hover{border-color:var(--blue);color:var(--blue)}
footer{text-align:center;padding:40px 60px;color:var(--muted);font-size:14px;border-top:1px solid var(--border)}
@media(max-width:768px){.hero{grid-template-columns:1fr;padding:100px 24px 60px}nav{padding:16px 24px}.nav-links{gap:20px}section{padding:60px 24px}.hero-right{display:none}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="hero-left">
    <h1>Hi, I'm <em>${data.name.split(' ')[0]}</em></h1>
    <div class="hero-role">${data.role}${data.location ? ' — ' + data.location : ''}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="btn-primary">Get in Touch</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-secondary" target="_blank">GitHub →</a>` : ''}
    </div>
  </div>
  <div class="hero-right">
    <div class="hero-stat"><div class="num">${data.skills.length}+</div><div class="label">Technologies</div></div>
    <div class="hero-stat"><div class="num">${data.projects.length}</div><div class="label">Projects Built</div></div>
    ${data.education ? `<div class="hero-stat"><div class="num">🎓</div><div class="label">${data.education}</div></div>` : ''}
  </div>
</div>
<section id="skills">
  <div class="section-tag">Skills</div>
  <div class="section-title">My Tech Stack</div>
  <div class="skills-grid">${data.skills.map(s => `<div class="skill-card">${s}</div>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-tag">Work</div>
  <div class="section-title">Featured Projects</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><div class="project-header"></div><div class="project-body"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-pill">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div></div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-section">
    <h2>Let's Work Together</h2>
    <p>I'm always open to new opportunities and collaborations.</p>
    <div class="contact-grid">
      ${data.email ? `<a href="mailto:${data.email}" class="contact-item">✉ ${data.email}</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="contact-item" target="_blank">GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="contact-item" target="_blank">LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} · ${new Date().getFullYear()} · Built with passion</footer>
</body>
</html>`
  },
  {
    id: 3,
    name: "Neon Cyber",
    description: "Futuristic dark with purple/pink neon glow",
    emoji: "⚡",
    swatch: "linear-gradient(135deg,#020010,#0a0020)",
    preview: "bg-slate-950 border-purple-500",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--purple:#a855f7;--pink:#ec4899;--cyan:#06b6d4;--bg:#020010;--surface:#0a0020;--text:#e0d0ff;--muted:#6b5a8a}
body{background:var(--bg);color:var(--text);font-family:'Exo 2',sans-serif;line-height:1.7;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at 20% 50%,rgba(168,85,247,0.08) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(236,72,153,0.06) 0%,transparent 50%);pointer-events:none}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(2,0,16,0.9);backdrop-filter:blur(16px);border-bottom:1px solid rgba(168,85,247,0.2);padding:18px 48px;display:flex;justify-content:space-between;align-items:center}
.nav-logo{font-family:'Orbitron',monospace;font-weight:900;font-size:18px;background:linear-gradient(90deg,var(--purple),var(--pink));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:32px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:13px;transition:color 0.2s;letter-spacing:0.05em}
.nav-links a:hover{color:var(--purple)}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:100px 48px 60px;max-width:1000px;margin:0 auto}
.hero-tag{font-family:'Orbitron',monospace;font-size:11px;color:var(--purple);letter-spacing:0.2em;text-transform:uppercase;margin-bottom:20px}
.hero h1{font-family:'Orbitron',monospace;font-size:clamp(36px,6vw,72px);font-weight:900;line-height:1.1;margin-bottom:16px;background:linear-gradient(135deg,#fff,var(--purple),var(--pink));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-role{font-size:18px;color:var(--cyan);margin-bottom:20px;font-weight:300}
.hero-bio{color:var(--muted);font-size:15px;max-width:560px;margin-bottom:40px}
.glow-btn{display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid var(--purple);color:var(--purple);padding:12px 28px;border-radius:4px;text-decoration:none;font-family:'Orbitron',monospace;font-size:12px;letter-spacing:0.1em;cursor:pointer;transition:all 0.3s;position:relative;overflow:hidden}
.glow-btn::before{content:'';position:absolute;inset:0;background:var(--purple);opacity:0;transition:opacity 0.3s}
.glow-btn:hover{box-shadow:0 0 30px rgba(168,85,247,0.5);color:#fff}
.glow-btn:hover::before{opacity:0.1}
.btn-row{display:flex;gap:16px}
section{padding:80px 48px;max-width:1000px;margin:0 auto}
.section-label{font-family:'Orbitron',monospace;font-size:11px;color:var(--purple);letter-spacing:0.2em;text-transform:uppercase;margin-bottom:8px}
.section-title{font-family:'Orbitron',monospace;font-size:32px;font-weight:900;color:#fff;margin-bottom:8px}
.neon-line{width:80px;height:2px;background:linear-gradient(90deg,var(--purple),var(--pink));margin-bottom:40px;box-shadow:0 0 10px rgba(168,85,247,0.5)}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-tag{border:1px solid rgba(168,85,247,0.3);color:var(--purple);padding:8px 16px;border-radius:4px;font-size:13px;font-family:'Orbitron',monospace;font-size:11px;letter-spacing:0.05em;background:rgba(168,85,247,0.05);transition:all 0.2s}
.skill-tag:hover{border-color:var(--purple);box-shadow:0 0 16px rgba(168,85,247,0.3);color:#fff}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:24px}
.project-card{background:var(--surface);border:1px solid rgba(168,85,247,0.2);border-radius:8px;padding:28px;transition:all 0.3s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--purple),var(--pink))}
.project-card:hover{border-color:rgba(168,85,247,0.5);box-shadow:0 0 40px rgba(168,85,247,0.15);transform:translateY(-4px)}
.project-card h3{color:#fff;font-family:'Orbitron',monospace;font-size:14px;margin-bottom:12px;letter-spacing:0.05em}
.project-card p{color:var(--muted);font-size:13px;margin-bottom:16px}
.tech-badge{background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.2);color:var(--cyan);padding:3px 10px;border-radius:3px;font-size:11px;font-family:'Orbitron',monospace}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{color:var(--pink);text-decoration:none;font-size:12px;font-family:'Orbitron',monospace;letter-spacing:0.05em}
.contact-box{background:var(--surface);border:1px solid rgba(168,85,247,0.2);border-radius:8px;padding:48px;text-align:center;position:relative;overflow:hidden}
.contact-box::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(168,85,247,0.1),transparent 70%)}
.contact-box h2{font-family:'Orbitron',monospace;font-size:28px;color:#fff;margin-bottom:12px}
.contact-box p{color:var(--muted);margin-bottom:32px}
.contact-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
footer{text-align:center;padding:40px;color:var(--muted);font-size:12px;font-family:'Orbitron',monospace;letter-spacing:0.1em;border-top:1px solid rgba(168,85,247,0.1)}
@media(max-width:600px){nav{padding:16px 20px}section{padding:60px 20px}.hero{padding:100px 20px 60px}}
</style>
</head>
<body>
<nav>
  <div class="nav-logo">${data.name.split(' ')[0].toUpperCase()}</div>
  <div class="nav-links">
    <a href="#skills">SKILLS</a>
    <a href="#projects">PROJECTS</a>
    <a href="#contact">CONTACT</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-tag">// Initializing Portfolio...</div>
  <h1>${data.name}</h1>
  <div class="hero-role">[ ${data.role} ]${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div class="btn-row">
    ${data.github ? `<a href="https://${data.github}" class="glow-btn" target="_blank">→ GitHub</a>` : ''}
    ${data.email ? `<a href="mailto:${data.email}" class="glow-btn">→ Contact</a>` : ''}
  </div>
</section>
<section id="skills">
  <div class="section-label">// Module_02</div>
  <div class="section-title">Tech Stack</div>
  <div class="neon-line"></div>
  <div class="skills-grid">${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
  ${data.education ? `<div style="margin-top:32px;border:1px solid rgba(168,85,247,0.2);border-radius:8px;padding:20px;background:rgba(168,85,247,0.04)"><div style="color:var(--cyan);font-family:Orbitron,monospace;font-size:11px;margin-bottom:4px">EDUCATION</div><div style="color:#fff">${data.education}</div></div>` : ''}
</section>
<section id="projects">
  <div class="section-label">// Module_03</div>
  <div class="section-title">Projects</div>
  <div class="neon-line"></div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">→ VIEW_PROJECT</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-box">
    <h2>CONNECT</h2>
    <p>Ready to build something extraordinary together.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="glow-btn">✉ EMAIL</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="glow-btn" target="_blank">GITHUB</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="glow-btn" target="_blank">LINKEDIN</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name.toUpperCase()} · ${new Date().getFullYear()} · ALL SYSTEMS OPERATIONAL</footer>
</body>
</html>`
  },
  {
    id: 4,
    name: "Editorial",
    description: "Magazine-style bold typography on cream paper",
    emoji: "📰",
    swatch: "linear-gradient(135deg,#faf6f0,#f0e8d8)",
    preview: "bg-amber-50 border-amber-900",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Karla:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1a0f00;--paper:#faf6f0;--accent:#8b2c0a;--muted:#7a6a5a;--border:#e0d5c5}
body{background:var(--paper);color:var(--ink);font-family:'Karla',sans-serif;line-height:1.7}
html{scroll-behavior:smooth}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:var(--ink);padding:16px 60px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-family:'Cormorant Garamond',serif;font-size:22px;color:var(--paper);font-style:italic}
.nav-links{display:flex;gap:32px}
.nav-links a{color:rgba(250,246,240,0.6);text-decoration:none;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;transition:color 0.2s}
.nav-links a:hover{color:var(--paper)}
.hero{min-height:100vh;display:grid;place-items:center;padding:120px 60px 80px;position:relative;overflow:hidden}
.hero::before{content:'${data.name.split(' ')[0].toUpperCase()}';position:absolute;font-family:'Cormorant Garamond',serif;font-size:clamp(120px,20vw,240px);font-weight:700;color:rgba(26,15,0,0.04);top:50%;left:50%;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none}
.hero-inner{text-align:center;max-width:800px}
.hero-issue{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--muted);margin-bottom:24px}
.hero h1{font-family:'Cormorant Garamond',serif;font-size:clamp(56px,10vw,120px);font-weight:700;line-height:0.9;margin-bottom:24px}
.hero h1 em{color:var(--accent);font-style:italic}
.hero-rule{width:80px;height:1px;background:var(--ink);margin:0 auto 24px}
.hero-role{font-size:14px;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.hero-bio{font-family:'Cormorant Garamond',serif;font-size:20px;font-style:italic;color:var(--muted);max-width:520px;margin:0 auto 40px}
.btn-ink{display:inline-block;background:var(--ink);color:var(--paper);padding:12px 32px;text-decoration:none;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;transition:all 0.2s;margin:0 8px}
.btn-ink:hover{background:var(--accent)}
.btn-outline{display:inline-block;background:transparent;color:var(--ink);border:1px solid var(--ink);padding:12px 32px;text-decoration:none;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;transition:all 0.2s;margin:0 8px}
.btn-outline:hover{background:var(--ink);color:var(--paper)}
section{padding:80px 60px;max-width:1000px;margin:0 auto}
.section-header{border-top:3px solid var(--ink);padding-top:20px;margin-bottom:48px}
.section-num{font-size:11px;letter-spacing:0.2em;color:var(--muted);text-transform:uppercase}
.section-title{font-family:'Cormorant Garamond',serif;font-size:48px;font-weight:700}
.skills-list{columns:3;gap:32px}
.skill-item{padding:8px 0;border-bottom:1px solid var(--border);font-size:14px;break-inside:avoid}
.projects-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.project-card{border-top:2px solid var(--ink);padding-top:24px}
.project-num{font-size:11px;letter-spacing:0.15em;color:var(--muted);text-transform:uppercase;margin-bottom:8px}
.project-card h3{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;margin-bottom:12px}
.project-card p{font-size:14px;color:var(--muted);margin-bottom:16px;line-height:1.6}
.project-tech{font-size:12px;color:var(--accent);letter-spacing:0.08em;margin-bottom:12px}
.project-link{color:var(--ink);font-size:12px;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;border-bottom:1px solid var(--ink)}
.contact-section{background:var(--ink);color:var(--paper);padding:80px 60px;text-align:center}
.contact-section h2{font-family:'Cormorant Garamond',serif;font-size:56px;font-style:italic;margin-bottom:16px}
.contact-section p{color:rgba(250,246,240,0.6);margin-bottom:40px;font-size:16px}
.contact-links{display:flex;justify-content:center;gap:20px;flex-wrap:wrap}
.contact-link{color:var(--paper);text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-bottom:1px solid rgba(250,246,240,0.3);padding-bottom:2px}
footer{background:var(--ink);color:rgba(250,246,240,0.4);text-align:center;padding:24px;font-size:12px;letter-spacing:0.1em}
@media(max-width:768px){.hero{padding:100px 24px 60px}.skills-list{columns:2}section{padding:60px 24px}.projects-grid{grid-template-columns:1fr}nav{padding:16px 24px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="hero-inner">
    <div class="hero-issue">Portfolio · ${new Date().getFullYear()}</div>
    <h1>${data.name.split(' ').map((w, i) => i === 0 ? w : `<em>${w}</em>`).join('<br/>')}</h1>
    <div class="hero-rule"></div>
    <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="btn-ink">Contact</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-outline" target="_blank">GitHub</a>` : ''}
    </div>
  </div>
</div>
<section id="skills">
  <div class="section-header">
    <div class="section-num">Chapter 01</div>
    <div class="section-title">Skills & Education</div>
  </div>
  <div class="skills-list">${data.skills.map(s => `<div class="skill-item">${s}</div>`).join('')}</div>
  ${data.education ? `<div style="margin-top:40px;padding:24px;border:1px solid var(--border)"><div style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);margin-bottom:4px">Education</div><div style="font-family:Cormorant Garamond,serif;font-size:22px">${data.education}</div></div>` : ''}
</section>
<section id="projects">
  <div class="section-header">
    <div class="section-num">Chapter 02</div>
    <div class="section-title">Selected Work</div>
  </div>
  <div class="projects-grid">
    ${data.projects.map((p, i) => `<div class="project-card"><div class="project-num">Project ${String(i+1).padStart(2,'0')}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<div class="contact-section" id="contact">
  <h2>Let's Talk</h2>
  <p>Available for new opportunities and collaborations.</p>
  <div class="contact-links">
    ${data.email ? `<a href="mailto:${data.email}" class="contact-link">${data.email}</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="contact-link" target="_blank">GitHub</a>` : ''}
    ${data.linkedin ? `<a href="https://${data.linkedin}" class="contact-link" target="_blank">LinkedIn</a>` : ''}
  </div>
</div>
<footer>${data.name.toUpperCase()} · ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 5,
    name: "Glassmorphism",
    description: "Frosted glass cards on a gradient mesh",
    emoji: "🔮",
    swatch: "linear-gradient(135deg,#0f0c29,#302b63)",
    preview: "bg-gradient-to-br from-blue-900 to-purple-900 border-white/20",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0f0c29;color:#fff;font-family:'Outfit',sans-serif;line-height:1.7;overflow-x:hidden;min-height:100vh}
body::before{content:'';position:fixed;inset:0;background:linear-gradient(135deg,#0f0c29 0%,#302b63 40%,#24243e 100%);z-index:-2}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(circle at 20% 30%,rgba(99,102,241,0.3) 0%,transparent 50%),radial-gradient(circle at 80% 70%,rgba(168,85,247,0.3) 0%,transparent 50%),radial-gradient(circle at 50% 50%,rgba(59,130,246,0.1) 0%,transparent 60%);z-index:-1}
.glass{background:rgba(255,255,255,0.05);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.1);border-radius:20px}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(15,12,41,0.8);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.08);padding:16px 48px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-weight:700;font-size:18px}
.nav-links{display:flex;gap:32px}
.nav-links a{color:rgba(255,255,255,0.6);text-decoration:none;font-size:14px;transition:color 0.2s}
.nav-links a:hover{color:#fff}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:100px 48px 60px;max-width:900px;margin:0 auto}
.hero-avatar{width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#a855f7);display:flex;align-items:center;justify-content:center;font-size:40px;margin:0 auto 32px;box-shadow:0 0 40px rgba(99,102,241,0.4)}
.hero h1{font-size:clamp(40px,7vw,80px);font-weight:800;margin-bottom:16px;background:linear-gradient(135deg,#fff,rgba(168,85,247,0.8));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-role{font-size:18px;color:rgba(255,255,255,0.6);margin-bottom:20px}
.hero-bio{font-size:16px;color:rgba(255,255,255,0.5);max-width:540px;margin:0 auto 40px}
.btn-glass{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.1);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.2);color:#fff;padding:12px 28px;border-radius:12px;text-decoration:none;font-size:15px;font-weight:500;transition:all 0.3s;margin:0 8px}
.btn-glass:hover{background:rgba(255,255,255,0.15);transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,0.2)}
.btn-primary-glass{background:linear-gradient(135deg,rgba(99,102,241,0.8),rgba(168,85,247,0.8));border:1px solid rgba(255,255,255,0.2)}
section{padding:80px 48px;max-width:1000px;margin:0 auto}
.section-title{font-size:36px;font-weight:800;margin-bottom:8px}
.section-sub{color:rgba(255,255,255,0.4);margin-bottom:40px}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-pill{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.8);padding:10px 20px;border-radius:50px;font-size:14px;font-weight:500;backdrop-filter:blur(10px);transition:all 0.2s}
.skill-pill:hover{background:rgba(99,102,241,0.2);border-color:rgba(99,102,241,0.4)}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.project-card{padding:28px;transition:all 0.3s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)}
.project-card:hover{transform:translateY(-6px);box-shadow:0 20px 60px rgba(0,0,0,0.3)}
.project-card h3{font-size:18px;font-weight:700;margin-bottom:10px}
.project-card p{color:rgba(255,255,255,0.5);font-size:14px;margin-bottom:16px}
.tech-badge{background:rgba(99,102,241,0.15);border:1px solid rgba(99,102,241,0.3);color:rgba(255,255,255,0.7);padding:3px 10px;border-radius:6px;font-size:12px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{color:#a5b4fc;text-decoration:none;font-size:14px}
.contact-box{padding:60px;text-align:center}
.contact-box h2{font-size:40px;font-weight:800;margin-bottom:12px}
.contact-box p{color:rgba(255,255,255,0.5);margin-bottom:40px}
.contact-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
footer{text-align:center;padding:40px;color:rgba(255,255,255,0.3);font-size:14px}
@media(max-width:600px){nav{padding:16px 20px}section{padding:60px 20px}.hero{padding:100px 20px 60px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-avatar">👨‍💻</div>
  <h1>${data.name}</h1>
  <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div>
    ${data.email ? `<a href="mailto:${data.email}" class="btn-glass btn-primary-glass">Get in Touch</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="btn-glass" target="_blank">GitHub →</a>` : ''}
  </div>
</section>
<section id="skills">
  <div class="section-title">Skills</div>
  <div class="section-sub">${data.education || 'Technologies I work with'}</div>
  <div class="skills-grid">${data.skills.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-title">Projects</div>
  <div class="section-sub">Things I've built</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card glass"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-box glass">
    <h2>Let's Connect</h2>
    <p>Open to new opportunities and collaborations.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="btn-glass">✉ Email</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-glass" target="_blank">GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="btn-glass" target="_blank">LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} © ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 6,
    name: "Brutalist Bold",
    description: "Raw, bold borders, high contrast black & yellow",
    emoji: "⚠️",
    swatch: "linear-gradient(135deg,#ffe600,#000)",
    preview: "bg-yellow-400 border-black",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Bebas+Neue&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--yellow:#ffe600;--black:#000;--white:#fff;--gray:#f0f0f0}
body{background:var(--white);color:var(--black);font-family:'Space Mono',monospace;line-height:1.6;overflow-x:hidden}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:var(--black);border-bottom:4px solid var(--yellow);padding:16px 40px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-family:'Bebas Neue',sans-serif;font-size:28px;color:var(--yellow);letter-spacing:0.1em}
.nav-links{display:flex;gap:24px}
.nav-links a{color:var(--white);text-decoration:none;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;border-bottom:2px solid transparent;transition:border-color 0.2s}
.nav-links a:hover{border-color:var(--yellow)}
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;padding:80px 40px 40px;gap:0;border-bottom:4px solid var(--black);background:var(--yellow)}
.hero-left{display:flex;flex-direction:column;justify-content:center;padding:40px;border-right:4px solid var(--black)}
.hero-left h1{font-family:'Bebas Neue',sans-serif;font-size:clamp(60px,10vw,120px);line-height:0.9;margin-bottom:24px;color:var(--black)}
.hero-role{font-size:14px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:16px;color:var(--black)}
.hero-bio{font-size:13px;color:#333;max-width:400px;margin-bottom:40px}
.hero-right{display:flex;flex-direction:column;justify-content:center;padding:40px}
.stat-box{border:4px solid var(--black);padding:24px;margin-bottom:16px;background:var(--white)}
.stat-box .num{font-family:'Bebas Neue',sans-serif;font-size:64px;line-height:1}
.stat-box .label{font-size:12px;letter-spacing:0.1em;text-transform:uppercase;font-weight:700}
.btn-brutal{display:inline-block;background:var(--black);color:var(--yellow);padding:14px 28px;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:4px solid var(--black);transition:all 0.15s;margin-right:12px}
.btn-brutal:hover{background:var(--yellow);color:var(--black)}
.btn-outline-brutal{display:inline-block;background:transparent;color:var(--black);border:4px solid var(--black);padding:14px 28px;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;transition:all 0.15s}
.btn-outline-brutal:hover{background:var(--black);color:var(--yellow)}
section{padding:80px 40px;border-bottom:4px solid var(--black)}
.section-header{display:flex;align-items:baseline;gap:24px;margin-bottom:48px;border-bottom:4px solid var(--black);padding-bottom:16px}
.section-num{font-family:'Bebas Neue',sans-serif;font-size:80px;color:var(--gray);line-height:1}
.section-title{font-family:'Bebas Neue',sans-serif;font-size:48px}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:0}
.skill-box{border:2px solid var(--black);padding:16px;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;transition:all 0.15s;margin:-1px}
.skill-box:hover{background:var(--yellow)}
.projects-grid{display:grid;grid-template-columns:1fr 1fr;gap:0}
.project-card{border:4px solid var(--black);padding:32px;margin:-2px;transition:all 0.15s}
.project-card:hover{background:var(--yellow)}
.project-num{font-family:'Bebas Neue',sans-serif;font-size:48px;line-height:1;color:var(--gray);margin-bottom:8px}
.project-card h3{font-size:20px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:12px}
.project-card p{font-size:13px;color:#333;margin-bottom:16px}
.project-tech{font-size:12px;font-weight:700;color:#555;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:12px}
.project-link{color:var(--black);font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;border-bottom:3px solid var(--black)}
.contact-section{background:var(--black);color:var(--yellow);padding:80px 40px;text-align:center}
.contact-section h2{font-family:'Bebas Neue',sans-serif;font-size:80px;margin-bottom:16px}
.contact-section p{color:rgba(255,230,0,0.6);margin-bottom:40px;font-size:14px}
.contact-links{display:flex;justify-content:center;gap:0;flex-wrap:wrap}
.contact-link{color:var(--yellow);text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:3px solid var(--yellow);padding:14px 28px;margin:4px;transition:all 0.15s}
.contact-link:hover{background:var(--yellow);color:var(--black)}
footer{background:var(--black);color:rgba(255,255,255,0.4);text-align:center;padding:20px;font-size:12px;font-weight:700;letter-spacing:0.1em}
@media(max-width:768px){.hero{grid-template-columns:1fr}.hero-right{display:none}.projects-grid{grid-template-columns:1fr}section{padding:60px 20px}nav{padding:16px 20px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Work</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="hero-left">
    <h1>${data.name.replace(' ', '\n')}</h1>
    <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="btn-brutal">Hire Me</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-outline-brutal" target="_blank">GitHub</a>` : ''}
    </div>
  </div>
  <div class="hero-right">
    <div class="stat-box"><div class="num">${data.skills.length}</div><div class="label">Skills</div></div>
    <div class="stat-box"><div class="num">${data.projects.length}</div><div class="label">Projects</div></div>
  </div>
</div>
<section id="skills">
  <div class="section-header"><div class="section-num">01</div><div class="section-title">Skills</div></div>
  <div class="skills-grid">${data.skills.map(s => `<div class="skill-box">${s}</div>`).join('')}</div>
  ${data.education ? `<div style="margin-top:32px;border:4px solid #000;padding:24px;display:inline-block"><div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">Education</div><div style="font-size:16px;font-weight:700">${data.education}</div></div>` : ''}
</section>
<section id="projects">
  <div class="section-header"><div class="section-num">02</div><div class="section-title">Work</div></div>
  <div class="projects-grid">
    ${data.projects.map((p, i) => `<div class="project-card"><div class="project-num">0${i+1}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View →</a>` : ''}</div>`).join('')}
  </div>
</section>
<div class="contact-section" id="contact">
  <h2>Let's Build Something</h2>
  <p>Available for new opportunities.</p>
  <div class="contact-links">
    ${data.email ? `<a href="mailto:${data.email}" class="contact-link">Email</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="contact-link" target="_blank">GitHub</a>` : ''}
    ${data.linkedin ? `<a href="https://${data.linkedin}" class="contact-link" target="_blank">LinkedIn</a>` : ''}
  </div>
</div>
<footer>${data.name.toUpperCase()} © ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 7,
    name: "Aurora Gradient",
    description: "Vibrant aurora borealis color flows",
    emoji: "🌌",
    swatch: "linear-gradient(135deg,#021a1a,#0d3a2a)",
    preview: "bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 border-teal-400",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#021a1a;color:#fff;font-family:'Poppins',sans-serif;line-height:1.7;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at 0% 0%,rgba(16,185,129,0.15) 0%,transparent 50%),radial-gradient(ellipse at 100% 100%,rgba(6,182,212,0.15) 0%,transparent 50%),radial-gradient(ellipse at 50% 50%,rgba(20,184,166,0.05) 0%,transparent 70%);z-index:0;pointer-events:none}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(2,26,26,0.85);backdrop-filter:blur(16px);border-bottom:1px solid rgba(16,185,129,0.2);padding:16px 48px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-weight:700;font-size:18px;background:linear-gradient(90deg,#10b981,#06b6d4);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:32px}
.nav-links a{color:rgba(255,255,255,0.5);text-decoration:none;font-size:14px;transition:color 0.2s}
.nav-links a:hover{color:#10b981}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:100px 48px 60px;max-width:900px;margin:0 auto;position:relative;z-index:1}
.hero-tag{display:inline-flex;align-items:center;gap:8px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);color:#10b981;padding:6px 16px;border-radius:50px;font-size:13px;margin-bottom:24px;width:fit-content}
.hero-dot{width:8px;height:8px;border-radius:50%;background:#10b981;animation:blink 2s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
.hero h1{font-size:clamp(44px,8vw,88px);font-weight:800;line-height:1;margin-bottom:16px;background:linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.8) 40%,#10b981 70%,#06b6d4 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-role{font-size:18px;color:rgba(255,255,255,0.5);margin-bottom:20px}
.hero-bio{font-size:16px;color:rgba(255,255,255,0.4);max-width:560px;margin-bottom:40px}
.btn-aurora{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#10b981,#06b6d4);color:#021a1a;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600;transition:all 0.3s;margin-right:12px}
.btn-aurora:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(16,185,129,0.4)}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;background:transparent;color:#10b981;border:1px solid rgba(16,185,129,0.4);padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:500;transition:all 0.3s}
.btn-ghost:hover{background:rgba(16,185,129,0.1);border-color:#10b981}
section{padding:80px 48px;max-width:1000px;margin:0 auto;position:relative;z-index:1}
.section-label{color:#10b981;font-size:13px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px}
.section-title{font-size:40px;font-weight:800;margin-bottom:8px}
.section-sub{color:rgba(255,255,255,0.4);margin-bottom:40px}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-pill{background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);color:rgba(255,255,255,0.8);padding:10px 20px;border-radius:50px;font-size:14px;transition:all 0.2s}
.skill-pill:hover{background:rgba(16,185,129,0.2);border-color:#10b981;color:#10b981}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.project-card{background:rgba(255,255,255,0.03);border:1px solid rgba(16,185,129,0.15);border-radius:16px;padding:28px;transition:all 0.3s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#10b981,#06b6d4)}
.project-card:hover{background:rgba(16,185,129,0.05);border-color:rgba(16,185,129,0.4);transform:translateY(-6px);box-shadow:0 20px 60px rgba(16,185,129,0.1)}
.project-card h3{font-size:18px;font-weight:700;margin-bottom:10px}
.project-card p{color:rgba(255,255,255,0.5);font-size:14px;margin-bottom:16px}
.tech-badge{background:rgba(6,182,212,0.1);border:1px solid rgba(6,182,212,0.2);color:#06b6d4;padding:3px 10px;border-radius:6px;font-size:12px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{color:#10b981;text-decoration:none;font-size:14px;font-weight:500}
.contact-box{background:rgba(16,185,129,0.05);border:1px solid rgba(16,185,129,0.2);border-radius:20px;padding:60px;text-align:center}
.contact-box h2{font-size:40px;font-weight:800;margin-bottom:12px}
.contact-box p{color:rgba(255,255,255,0.4);margin-bottom:40px}
.contact-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
footer{text-align:center;padding:40px;color:rgba(255,255,255,0.2);font-size:14px;position:relative;z-index:1}
@media(max-width:600px){nav{padding:16px 20px}section{padding:60px 20px}.hero{padding:100px 20px 60px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-tag"><div class="hero-dot"></div> Available for opportunities</div>
  <h1>${data.name}</h1>
  <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div>
    ${data.email ? `<a href="mailto:${data.email}" class="btn-aurora">Get in Touch →</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="btn-ghost" target="_blank">GitHub</a>` : ''}
  </div>
</section>
<section id="skills">
  <div class="section-label">Skills</div>
  <div class="section-title">What I Know</div>
  <div class="section-sub">${data.education || 'My technical toolkit'}</div>
  <div class="skills-grid">${data.skills.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-label">Projects</div>
  <div class="section-title">What I've Built</div>
  <div class="section-sub">A selection of my work</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-box">
    <h2>Let's Connect</h2>
    <p>I'm always open to discussing new projects and opportunities.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="btn-aurora">✉ Email</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-ghost" target="_blank">GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="btn-ghost" target="_blank">LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} · ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 8,
    name: "Retro 90s",
    description: "Nostalgic retro web with pixel-perfect charm",
    emoji: "🕹️",
    swatch: "linear-gradient(135deg,#0d0221,#1a0a3a)",
    preview: "bg-indigo-900 border-yellow-300",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}'s Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=VT323&family=Press+Start+2P&family=Inconsolata:wght@400;700&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0d0221;--surface:#1a0a3a;--purple:#7c3aed;--pink:#f472b6;--yellow:#fbbf24;--cyan:#22d3ee;--text:#e9d5ff}
body{background:var(--bg);color:var(--text);font-family:'Inconsolata',monospace;line-height:1.6;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(124,58,237,0.03) 3px,rgba(124,58,237,0.03) 4px);pointer-events:none}
nav{position:fixed;top:0;width:100%;z-index:100;background:var(--surface);border-bottom:3px solid var(--purple);padding:12px 40px;display:flex;justify-content:space-between;align-items:center}
.nav-logo{font-family:'Press Start 2P',monospace;font-size:14px;color:var(--yellow);text-shadow:2px 2px 0 var(--purple)}
.nav-links{display:flex;gap:24px}
.nav-links a{color:var(--cyan);text-decoration:none;font-size:13px;border:1px solid transparent;padding:4px 8px;transition:all 0.2s}
.nav-links a:hover{border-color:var(--cyan);background:rgba(34,211,238,0.1)}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:100px 40px 60px;max-width:900px;margin:0 auto;text-align:center}
.pixel-border{border:3px solid var(--purple);box-shadow:4px 4px 0 var(--pink);padding:40px;margin-bottom:40px;background:rgba(124,58,237,0.05)}
.hero h1{font-family:'Press Start 2P',monospace;font-size:clamp(18px,3vw,32px);color:var(--yellow);text-shadow:3px 3px 0 var(--purple);margin-bottom:16px;line-height:1.5}
.hero-role{font-family:'VT323',monospace;font-size:28px;color:var(--cyan);margin-bottom:16px}
.hero-bio{font-size:14px;color:var(--text);opacity:0.8;max-width:540px;margin:0 auto 32px}
.retro-btn{display:inline-block;background:var(--purple);color:var(--yellow);padding:12px 24px;text-decoration:none;font-family:'Press Start 2P',monospace;font-size:11px;border:none;cursor:pointer;box-shadow:4px 4px 0 var(--pink);transition:all 0.1s;margin:8px}
.retro-btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--pink)}
.retro-btn-outline{background:transparent;color:var(--cyan);border:3px solid var(--cyan);box-shadow:4px 4px 0 var(--purple)}
.retro-btn-outline:hover{background:rgba(34,211,238,0.1)}
section{padding:60px 40px;max-width:900px;margin:0 auto}
.section-title{font-family:'Press Start 2P',monospace;font-size:18px;color:var(--yellow);margin-bottom:32px;text-shadow:2px 2px 0 var(--purple);padding-bottom:16px;border-bottom:3px solid var(--purple)}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
.skill-box{background:var(--surface);border:2px solid var(--purple);padding:12px;font-size:13px;text-align:center;color:var(--cyan);transition:all 0.2s}
.skill-box:hover{background:rgba(124,58,237,0.2);border-color:var(--cyan);box-shadow:2px 2px 0 var(--cyan)}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:24px}
.project-card{background:var(--surface);border:3px solid var(--purple);padding:24px;box-shadow:4px 4px 0 var(--pink);transition:all 0.2s}
.project-card:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--pink)}
.project-card h3{font-family:'VT323',monospace;font-size:24px;color:var(--yellow);margin-bottom:8px}
.project-card p{font-size:13px;color:var(--text);opacity:0.8;margin-bottom:16px}
.tech-badge{background:rgba(34,211,238,0.1);border:1px solid var(--cyan);color:var(--cyan);padding:3px 8px;font-size:11px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.project-link{color:var(--pink);text-decoration:none;font-size:12px}
.contact-section{background:var(--surface);border:3px solid var(--yellow);padding:48px 40px;text-align:center;box-shadow:8px 8px 0 var(--purple);max-width:700px;margin:0 auto 60px}
.contact-section h2{font-family:'Press Start 2P',monospace;font-size:20px;color:var(--yellow);margin-bottom:12px;text-shadow:2px 2px 0 var(--purple)}
.contact-section p{font-size:14px;opacity:0.7;margin-bottom:32px}
footer{text-align:center;padding:24px;border-top:3px solid var(--purple);font-family:'Press Start 2P',monospace;font-size:10px;color:var(--purple)}
@media(max-width:600px){nav{padding:12px 20px}.nav-logo{font-size:10px}section{padding:60px 20px}.projects-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<nav>
  <div class="nav-logo">${data.name.split(' ')[0]}.exe</div>
  <div class="nav-links">
    <a href="#skills">[SKILLS]</a>
    <a href="#projects">[WORK]</a>
    <a href="#contact">[CONTACT]</a>
  </div>
</nav>
<section class="hero">
  <div class="pixel-border">
    <h1>PLAYER 1:<br/>${data.name}</h1>
    <div class="hero-role">CLASS: ${data.role.toUpperCase()}${data.location ? ' | ' + data.location.toUpperCase() : ''}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.github ? `<a href="https://${data.github}" class="retro-btn" target="_blank">[ GITHUB ]</a>` : ''}
      ${data.email ? `<a href="mailto:${data.email}" class="retro-btn retro-btn-outline">[ CONTACT ]</a>` : ''}
    </div>
  </div>
</section>
<section id="skills">
  <div class="section-title">// TECH TREE</div>
  <div class="skills-grid">${data.skills.map(s => `<div class="skill-box">${s}</div>`).join('')}</div>
  ${data.education ? `<div style="margin-top:24px;border:2px solid var(--yellow);padding:16px;display:inline-block"><span style="color:var(--yellow)">EDU: </span>${data.education}</div>` : ''}
</section>
<section id="projects">
  <div class="section-title">// COMPLETED QUESTS</div>
  <div class="projects-grid">
    ${data.projects.map((p, i) => `<div class="project-card"><h3>[${i+1}] ${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">→ VIEW</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-section">
    <h2>INSERT COIN</h2>
    <p>Ready to start a new quest together?</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="retro-btn">EMAIL</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="retro-btn" target="_blank">GITHUB</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="retro-btn" target="_blank">LINKEDIN</a>` : ''}
    </div>
  </div>
</section>
<footer>© ${new Date().getFullYear()} ${data.name.toUpperCase()} · ALL RIGHTS RESERVED · GAME OVER</footer>
</body>
</html>`
  },
  {
    id: 9,
    name: "Monochrome Pro",
    description: "Sleek black & white, ultra-professional",
    emoji: "🖤",
    swatch: "linear-gradient(135deg,#0a0a0a,#111)",
    preview: "bg-zinc-950 border-zinc-600",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0a0a0a;--surface:#111;--border:#222;--text:#f0f0f0;--muted:#666;--white:#fff}
body{background:var(--bg);color:var(--text);font-family:'Barlow',sans-serif;line-height:1.7}
html{scroll-behavior:smooth}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:var(--bg);border-bottom:1px solid var(--border);padding:20px 60px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-size:16px;font-weight:600;letter-spacing:0.05em}
.nav-links{display:flex;gap:40px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;transition:color 0.2s}
.nav-links a:hover{color:var(--white)}
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:80px 60px;gap:80px;max-width:1200px;margin:0 auto}
.hero-left h1{font-size:clamp(48px,7vw,96px);font-weight:700;line-height:0.95;margin-bottom:32px;letter-spacing:-0.02em}
.hero-left h1 span{color:var(--muted);font-weight:300;font-style:italic}
.hero-role{font-size:14px;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);margin-bottom:24px}
.hero-bio{font-size:16px;color:var(--muted);max-width:400px;margin-bottom:40px;font-weight:300;line-height:1.8}
.hero-right{display:flex;flex-direction:column;gap:1px}
.hero-line{display:flex;justify-content:space-between;align-items:center;padding:24px 0;border-bottom:1px solid var(--border)}
.hero-line:first-child{border-top:1px solid var(--border)}
.hero-line .key{font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted)}
.hero-line .val{font-size:14px;font-weight:500}
.btn-white{display:inline-block;background:var(--white);color:var(--bg);padding:14px 32px;text-decoration:none;font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;transition:all 0.2s;margin-right:12px}
.btn-white:hover{background:#ddd}
.btn-border{display:inline-block;background:transparent;color:var(--white);border:1px solid var(--border);padding:14px 32px;text-decoration:none;font-size:13px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;transition:all 0.2s}
.btn-border:hover{border-color:var(--white)}
section{padding:80px 60px;max-width:1200px;margin:0 auto;border-top:1px solid var(--border)}
.section-label{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.section-title{font-size:48px;font-weight:700;letter-spacing:-0.02em;margin-bottom:48px}
.skills-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1px;background:var(--border)}
.skill-item{background:var(--bg);padding:20px 24px;font-size:14px;font-weight:500;transition:background 0.2s}
.skill-item:hover{background:var(--surface)}
.projects-list{display:flex;flex-direction:column;gap:0}
.project-row{display:grid;grid-template-columns:60px 1fr 1fr auto;align-items:start;padding:32px 0;border-bottom:1px solid var(--border);gap:32px;transition:opacity 0.2s}
.project-row:hover{opacity:0.7}
.project-num{font-size:13px;color:var(--muted);font-weight:300}
.project-row h3{font-size:20px;font-weight:700;margin-bottom:8px}
.project-row p{color:var(--muted);font-size:14px;font-weight:300}
.project-tech-col{font-size:13px;color:var(--muted)}
.project-link-col a{color:var(--white);text-decoration:none;font-size:13px;white-space:nowrap;border-bottom:1px solid var(--border);padding-bottom:2px}
.contact-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:32px}
.contact-left h2{font-size:56px;font-weight:700;letter-spacing:-0.02em;margin-bottom:12px}
.contact-left p{color:var(--muted);font-size:16px;font-weight:300}
.contact-links{display:flex;flex-direction:column;gap:16px;align-items:flex-end}
.contact-link{color:var(--white);text-decoration:none;font-size:14px;letter-spacing:0.05em;border-bottom:1px solid var(--border);padding-bottom:4px;transition:border-color 0.2s}
.contact-link:hover{border-color:var(--white)}
footer{padding:24px 60px;border-top:1px solid var(--border);display:flex;justify-content:space-between;color:var(--muted);font-size:13px}
@media(max-width:768px){.hero{grid-template-columns:1fr;padding:100px 24px 60px}.hero-right{display:none}section{padding:60px 24px}nav{padding:16px 24px}.project-row{grid-template-columns:1fr}.footer{padding:20px 24px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="hero-left">
    <h1>${data.name.split(' ')[0]}<br/><span>${data.name.split(' ').slice(1).join(' ')}</span></h1>
    <div class="hero-role">${data.role}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="btn-white">Hire Me</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-border" target="_blank">GitHub</a>` : ''}
    </div>
  </div>
  <div class="hero-right">
    ${data.location ? `<div class="hero-line"><span class="key">Location</span><span class="val">${data.location}</span></div>` : ''}
    ${data.education ? `<div class="hero-line"><span class="key">Education</span><span class="val">${data.education}</span></div>` : ''}
    <div class="hero-line"><span class="key">Skills</span><span class="val">${data.skills.length}+ Technologies</span></div>
    <div class="hero-line"><span class="key">Projects</span><span class="val">${data.projects.length} Completed</span></div>
    ${data.github ? `<div class="hero-line"><span class="key">GitHub</span><span class="val"><a href="https://${data.github}" style="color:inherit;text-decoration:none" target="_blank">${data.github}</a></span></div>` : ''}
  </div>
</div>
<section id="skills">
  <div class="section-label">Capabilities</div>
  <div class="section-title">Tech Stack</div>
  <div class="skills-list">${data.skills.map(s => `<div class="skill-item">${s}</div>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-label">Work</div>
  <div class="section-title">Selected Projects</div>
  <div class="projects-list">
    ${data.projects.map((p, i) => `<div class="project-row"><div class="project-num">0${i+1}</div><div><h3>${p.name}</h3><p>${p.desc}</p></div><div class="project-tech-col">${p.tech}</div><div class="project-link-col">${p.link ? `<a href="https://${p.link}" target="_blank">View →</a>` : ''}</div></div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-row">
    <div class="contact-left">
      <h2>Let's<br/>Talk</h2>
      <p>Open to opportunities.</p>
    </div>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="contact-link">${data.email}</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="contact-link" target="_blank">${data.github}</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="contact-link" target="_blank">${data.linkedin}</a>` : ''}
    </div>
  </div>
</section>
<footer><span>${data.name}</span><span>© ${new Date().getFullYear()}</span></footer>
</body>
</html>`
  },
  {
    id: 10,
    name: "Warm Earthy",
    description: "Cozy terracotta tones, warm and approachable",
    emoji: "🌿",
    swatch: "linear-gradient(135deg,#1a0a00,#2a1500)",
    preview: "bg-orange-950 border-orange-400",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Nunito:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#1a0a00;--surface:#2a1500;--terra:#e07b39;--cream:#fdf3e7;--muted:#a07858;--border:#3d2010;--text:#f5e8d8}
body{background:var(--bg);color:var(--text);font-family:'Nunito',sans-serif;line-height:1.7;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at 30% 20%,rgba(224,123,57,0.08) 0%,transparent 50%);pointer-events:none}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(26,10,0,0.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);padding:18px 52px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-family:'Libre Baskerville',serif;font-size:18px;font-style:italic;color:var(--terra)}
.nav-links{display:flex;gap:32px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:14px;transition:color 0.2s}
.nav-links a:hover{color:var(--terra)}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:100px 52px 60px;max-width:900px;margin:0 auto}
.hero-greeting{font-family:'Libre Baskerville',serif;font-style:italic;color:var(--terra);font-size:20px;margin-bottom:16px}
.hero h1{font-family:'Libre Baskerville',serif;font-size:clamp(48px,8vw,88px);font-weight:700;line-height:1;margin-bottom:20px;color:var(--cream)}
.hero-role{font-size:16px;color:var(--muted);margin-bottom:20px;letter-spacing:0.03em}
.hero-bio{font-size:16px;color:var(--muted);max-width:540px;margin-bottom:40px;line-height:1.8}
.btn-terra{display:inline-block;background:var(--terra);color:var(--cream);padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600;transition:all 0.3s;margin-right:12px}
.btn-terra:hover{background:#c96d2e;transform:translateY(-2px)}
.btn-ghost-terra{display:inline-block;background:transparent;color:var(--terra);border:1px solid rgba(224,123,57,0.4);padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:500;transition:all 0.3s}
.btn-ghost-terra:hover{border-color:var(--terra);background:rgba(224,123,57,0.08)}
section{padding:80px 52px;max-width:1000px;margin:0 auto}
.section-tag{display:inline-block;background:rgba(224,123,57,0.1);border:1px solid rgba(224,123,57,0.25);color:var(--terra);padding:4px 14px;border-radius:50px;font-size:12px;font-weight:600;margin-bottom:12px;letter-spacing:0.05em}
.section-title{font-family:'Libre Baskerville',serif;font-size:40px;font-weight:700;color:var(--cream);margin-bottom:48px}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-pill{background:var(--surface);border:1px solid var(--border);color:var(--text);padding:10px 20px;border-radius:50px;font-size:14px;font-weight:500;transition:all 0.2s}
.skill-pill:hover{border-color:var(--terra);color:var(--terra)}
.edu-block{background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--terra);padding:20px 24px;border-radius:4px;margin-top:28px;border-radius:0 12px 12px 0}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.project-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;transition:all 0.3s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;background:var(--terra)}
.project-card:hover{border-color:rgba(224,123,57,0.4);transform:translateY(-4px)}
.project-card h3{font-family:'Libre Baskerville',serif;font-size:20px;font-weight:700;color:var(--cream);margin-bottom:10px}
.project-card p{color:var(--muted);font-size:14px;margin-bottom:16px}
.tech-pill{background:rgba(224,123,57,0.08);border:1px solid rgba(224,123,57,0.2);color:var(--terra);padding:3px 10px;border-radius:20px;font-size:12px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{color:var(--terra);text-decoration:none;font-size:14px;font-weight:600}
.contact-wrap{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:60px;text-align:center}
.contact-wrap h2{font-family:'Libre Baskerville',serif;font-size:44px;font-style:italic;color:var(--cream);margin-bottom:12px}
.contact-wrap p{color:var(--muted);margin-bottom:40px;font-size:16px}
.contact-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
footer{text-align:center;padding:40px;color:var(--muted);font-size:14px;border-top:1px solid var(--border)}
@media(max-width:600px){nav{padding:16px 20px}section{padding:60px 20px}.hero{padding:100px 20px 60px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-greeting">Hello, I'm</div>
  <h1>${data.name}</h1>
  <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div>
    ${data.email ? `<a href="mailto:${data.email}" class="btn-terra">Say Hello →</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="btn-ghost-terra" target="_blank">View GitHub</a>` : ''}
  </div>
</section>
<section id="skills">
  <div class="section-tag">Skills</div>
  <div class="section-title">What I Work With</div>
  <div class="skills-grid">${data.skills.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>
  ${data.education ? `<div class="edu-block"><div style="font-size:12px;color:var(--terra);font-weight:700;margin-bottom:4px;letter-spacing:0.05em;text-transform:uppercase">Education</div><div style="color:var(--cream);font-size:15px">${data.education}</div></div>` : ''}
</section>
<section id="projects">
  <div class="section-tag">Work</div>
  <div class="section-title">Things I've Made</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-pill">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-wrap">
    <h2>Let's Connect</h2>
    <p>I'd love to hear about your project or opportunity.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="btn-terra">✉ Email Me</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-ghost-terra" target="_blank">GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="btn-ghost-terra" target="_blank">LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} · Made with passion · ${new Date().getFullYear()}</footer>
</body>
</html>`
  },
  {
    id: 11,
    name: "Navy Executive",
    description: "Deep navy, gold accents — corporate-ready",
    emoji: "👔",
    swatch: "linear-gradient(135deg,#0a1628,#0f2044)",
    preview: "bg-blue-950 border-yellow-500",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name} — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;1,300&family=Source+Sans+3:wght@300;400;500;600&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--navy:#0a1628;--navy2:#0f2044;--gold:#c9a84c;--gold2:#f0c96e;--cream:#f8f4ed;--muted:#7a8fa6;--border:#1e3a5f;--text:#e8eef5}
body{background:var(--navy);color:var(--text);font-family:'Source Sans 3',sans-serif;line-height:1.7;overflow-x:hidden}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(10,22,40,0.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);padding:18px 60px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-family:'Merriweather',serif;font-size:18px;color:var(--gold)}
.nav-links{display:flex;gap:36px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:14px;letter-spacing:0.04em;transition:color 0.2s}
.nav-links a:hover{color:var(--gold)}
.hero{min-height:100vh;display:grid;grid-template-columns:3fr 2fr;align-items:center;padding:80px 60px;max-width:1200px;margin:0 auto;gap:60px}
.hero-left{}
.gold-line{width:48px;height:3px;background:var(--gold);margin-bottom:24px}
.hero h1{font-family:'Merriweather',serif;font-size:clamp(40px,5vw,72px);font-weight:700;line-height:1.1;margin-bottom:20px;color:#fff}
.hero-role{font-size:16px;letter-spacing:0.06em;color:var(--gold);text-transform:uppercase;margin-bottom:20px;font-weight:500}
.hero-bio{font-size:16px;color:var(--muted);max-width:480px;margin-bottom:40px;line-height:1.8;font-weight:300}
.btn-gold{display:inline-block;background:var(--gold);color:var(--navy);padding:14px 32px;text-decoration:none;font-size:14px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:all 0.2s;margin-right:12px}
.btn-gold:hover{background:var(--gold2)}
.btn-navy-outline{display:inline-block;background:transparent;color:var(--gold);border:1px solid rgba(201,168,76,0.4);padding:14px 32px;text-decoration:none;font-size:14px;font-weight:500;letter-spacing:0.06em;text-transform:uppercase;transition:all 0.2s}
.btn-navy-outline:hover{border-color:var(--gold);background:rgba(201,168,76,0.06)}
.hero-right{background:var(--navy2);border:1px solid var(--border);padding:36px}
.hero-right-title{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--muted);margin-bottom:20px}
.info-row{padding:16px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center}
.info-row:last-child{border:none}
.info-key{font-size:12px;color:var(--muted);letter-spacing:0.06em;text-transform:uppercase}
.info-val{font-size:14px;color:var(--text);font-weight:500;text-align:right}
section{padding:80px 60px;max-width:1200px;margin:0 auto;border-top:1px solid var(--border)}
.section-eyebrow{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);margin-bottom:8px}
.section-title{font-family:'Merriweather',serif;font-size:40px;font-weight:700;color:#fff;margin-bottom:48px}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1px;background:var(--border)}
.skill-item{background:var(--navy);padding:18px 24px;font-size:14px;font-weight:500;transition:background 0.2s;letter-spacing:0.02em}
.skill-item:hover{background:var(--navy2)}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px}
.project-card{background:var(--navy2);border:1px solid var(--border);border-top:3px solid var(--gold);padding:28px;transition:all 0.3s}
.project-card:hover{border-color:rgba(201,168,76,0.5);box-shadow:0 12px 40px rgba(0,0,0,0.3);transform:translateY(-4px)}
.project-card h3{font-family:'Merriweather',serif;font-size:18px;font-weight:700;color:#fff;margin-bottom:10px}
.project-card p{color:var(--muted);font-size:14px;margin-bottom:16px;line-height:1.6;font-weight:300}
.tech-badge{background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.2);color:var(--gold);padding:3px 10px;font-size:12px;letter-spacing:0.04em}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{color:var(--gold);text-decoration:none;font-size:13px;font-weight:500;letter-spacing:0.04em;text-transform:uppercase}
.contact-wrap{background:var(--navy2);border:1px solid var(--border);padding:60px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.contact-left h2{font-family:'Merriweather',serif;font-size:40px;color:#fff;margin-bottom:12px}
.contact-left p{color:var(--muted);font-size:15px;line-height:1.7;font-weight:300}
.contact-links{display:flex;flex-direction:column;gap:12px}
.contact-link{color:var(--text);text-decoration:none;font-size:14px;padding:14px 20px;border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;transition:all 0.2s;letter-spacing:0.04em}
.contact-link:hover{border-color:var(--gold);color:var(--gold)}
footer{text-align:center;padding:32px 60px;border-top:1px solid var(--border);color:var(--muted);font-size:13px;letter-spacing:0.05em}
@media(max-width:768px){.hero{grid-template-columns:1fr;padding:100px 24px 60px}.hero-right{display:none}section{padding:60px 24px}nav{padding:16px 24px}.contact-wrap{grid-template-columns:1fr}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="hero-left">
    <div class="gold-line"></div>
    <h1>${data.name}</h1>
    <div class="hero-role">${data.role}</div>
    <p class="hero-bio">${data.bio}</p>
    <div>
      ${data.email ? `<a href="mailto:${data.email}" class="btn-gold">Get in Touch</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-navy-outline" target="_blank">GitHub</a>` : ''}
    </div>
  </div>
  <div class="hero-right">
    <div class="hero-right-title">Profile Overview</div>
    ${data.location ? `<div class="info-row"><span class="info-key">Location</span><span class="info-val">${data.location}</span></div>` : ''}
    ${data.education ? `<div class="info-row"><span class="info-key">Education</span><span class="info-val">${data.education}</span></div>` : ''}
    <div class="info-row"><span class="info-key">Skills</span><span class="info-val">${data.skills.length} Technologies</span></div>
    <div class="info-row"><span class="info-key">Projects</span><span class="info-val">${data.projects.length} Completed</span></div>
  </div>
</div>
<section id="skills">
  <div class="section-eyebrow">Expertise</div>
  <div class="section-title">Skills & Technologies</div>
  <div class="skills-grid">${data.skills.map(s => `<div class="skill-item">${s}</div>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-eyebrow">Portfolio</div>
  <div class="section-title">Selected Projects</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-wrap">
    <div class="contact-left">
      <h2>Let's Work Together</h2>
      <p>I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, I'd love to hear from you.</p>
    </div>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="contact-link"><span>Email</span><span>→</span></a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="contact-link" target="_blank"><span>GitHub</span><span>→</span></a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="contact-link" target="_blank"><span>LinkedIn</span><span>→</span></a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} · ${new Date().getFullYear()} · All Rights Reserved</footer>
</body>
</html>`
  },
  {
    id: 12,
    name: "Sunset Gradient",
    description: "Warm sunset vibes, orange to pink",
    emoji: "🌅",
    swatch: "linear-gradient(135deg,#12040a,#2a0a12)",
    preview: "bg-gradient-to-br from-orange-900 to-pink-900 border-orange-400",
    generate: (data) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${data.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#12040a;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.7;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at 10% 10%,rgba(251,146,60,0.12) 0%,transparent 50%),radial-gradient(ellipse at 90% 80%,rgba(244,114,182,0.12) 0%,transparent 50%);pointer-events:none;z-index:0}
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(18,4,10,0.85);backdrop-filter:blur(16px);border-bottom:1px solid rgba(251,146,60,0.15);padding:16px 48px;display:flex;justify-content:space-between;align-items:center}
.nav-name{font-weight:700;font-size:18px;background:linear-gradient(90deg,#fb923c,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:32px}
.nav-links a{color:rgba(255,255,255,0.45);text-decoration:none;font-size:14px;transition:color 0.2s}
.nav-links a:hover{color:#fb923c}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:100px 48px 60px;max-width:900px;margin:0 auto;position:relative;z-index:1}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(251,146,60,0.1);border:1px solid rgba(251,146,60,0.25);color:#fb923c;padding:6px 16px;border-radius:50px;font-size:13px;font-weight:500;margin-bottom:28px;width:fit-content}
.hero h1{font-size:clamp(44px,8vw,88px);font-weight:800;line-height:0.95;margin-bottom:20px;background:linear-gradient(135deg,#fff 0%,rgba(251,146,60,0.9) 50%,#f472b6 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-role{font-size:18px;color:rgba(255,255,255,0.45);margin-bottom:20px}
.hero-bio{font-size:16px;color:rgba(255,255,255,0.4);max-width:540px;margin-bottom:44px;line-height:1.8}
.btn-sunset{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#fb923c,#f472b6);color:#fff;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600;transition:all 0.3s;margin-right:12px}
.btn-sunset:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(251,146,60,0.35)}
.btn-ghost-sunset{display:inline-flex;background:transparent;color:#fb923c;border:1px solid rgba(251,146,60,0.35);padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:500;transition:all 0.3s}
.btn-ghost-sunset:hover{border-color:#fb923c;background:rgba(251,146,60,0.08)}
section{padding:80px 48px;max-width:1000px;margin:0 auto;position:relative;z-index:1}
.section-label{font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;background:linear-gradient(90deg,#fb923c,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.section-title{font-size:40px;font-weight:800;margin-bottom:8px}
.section-sub{color:rgba(255,255,255,0.35);margin-bottom:40px}
.skills-wrap{display:flex;flex-wrap:wrap;gap:12px}
.skill-chip{background:rgba(251,146,60,0.07);border:1px solid rgba(251,146,60,0.18);color:rgba(255,255,255,0.75);padding:10px 20px;border-radius:50px;font-size:14px;font-weight:500;transition:all 0.2s}
.skill-chip:hover{background:rgba(251,146,60,0.15);border-color:#fb923c;color:#fb923c}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.project-card{background:rgba(255,255,255,0.03);border:1px solid rgba(251,146,60,0.12);border-radius:20px;padding:28px;transition:all 0.3s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#fb923c,#f472b6)}
.project-card:hover{background:rgba(251,146,60,0.05);border-color:rgba(251,146,60,0.35);transform:translateY(-6px);box-shadow:0 20px 60px rgba(251,146,60,0.08)}
.project-card h3{font-size:18px;font-weight:700;margin-bottom:10px}
.project-card p{color:rgba(255,255,255,0.45);font-size:14px;margin-bottom:16px;line-height:1.6}
.tech-badge{background:rgba(244,114,182,0.08);border:1px solid rgba(244,114,182,0.2);color:#f9a8d4;padding:3px 10px;border-radius:6px;font-size:12px}
.project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.project-link{background:linear-gradient(90deg,#fb923c,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-decoration:none;font-size:14px;font-weight:600}
.contact-box{background:rgba(251,146,60,0.05);border:1px solid rgba(251,146,60,0.18);border-radius:24px;padding:60px;text-align:center}
.contact-box h2{font-size:44px;font-weight:800;margin-bottom:12px;background:linear-gradient(135deg,#fff,#fb923c,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.contact-box p{color:rgba(255,255,255,0.4);margin-bottom:40px;font-size:16px}
.contact-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
footer{text-align:center;padding:40px;color:rgba(255,255,255,0.2);font-size:14px;position:relative;z-index:1}
@media(max-width:600px){nav{padding:16px 20px}section{padding:60px 20px}.hero{padding:100px 20px 60px}}
</style>
</head>
<body>
<nav>
  <div class="nav-name">${data.name}</div>
  <div class="nav-links">
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
<section class="hero">
  <div class="hero-badge">✦ Open to Work</div>
  <h1>${data.name}</h1>
  <div class="hero-role">${data.role}${data.location ? ' · ' + data.location : ''}</div>
  <p class="hero-bio">${data.bio}</p>
  <div>
    ${data.email ? `<a href="mailto:${data.email}" class="btn-sunset">Let's Talk →</a>` : ''}
    ${data.github ? `<a href="https://${data.github}" class="btn-ghost-sunset" target="_blank">GitHub</a>` : ''}
  </div>
</section>
<section id="skills">
  <div class="section-label">Skills</div>
  <div class="section-title">My Toolkit</div>
  <div class="section-sub">${data.education || 'Technologies I love working with'}</div>
  <div class="skills-wrap">${data.skills.map(s => `<span class="skill-chip">${s}</span>`).join('')}</div>
</section>
<section id="projects">
  <div class="section-label">Projects</div>
  <div class="section-title">What I've Built</div>
  <div class="section-sub">A collection of my favourite work</div>
  <div class="projects-grid">
    ${data.projects.map(p => `<div class="project-card"><h3>${p.name}</h3><p>${p.desc}</p><div class="project-tech">${p.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}</div>${p.link ? `<a href="https://${p.link}" class="project-link" target="_blank">View Project →</a>` : ''}</div>`).join('')}
  </div>
</section>
<section id="contact">
  <div class="contact-box">
    <h2>Let's Connect</h2>
    <p>I'm always excited about new projects and opportunities.</p>
    <div class="contact-links">
      ${data.email ? `<a href="mailto:${data.email}" class="btn-sunset">✉ Email</a>` : ''}
      ${data.github ? `<a href="https://${data.github}" class="btn-ghost-sunset" target="_blank">GitHub</a>` : ''}
      ${data.linkedin ? `<a href="https://${data.linkedin}" class="btn-ghost-sunset" target="_blank">LinkedIn</a>` : ''}
    </div>
  </div>
</section>
<footer>${data.name} · ${new Date().getFullYear()} · Built with passion</footer>
</body>
</html>`
  }
];
