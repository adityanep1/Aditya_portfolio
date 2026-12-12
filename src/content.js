// ---------- EDIT THESE: email, linkedin, resume (put resume.pdf in /public) ----------
export var CFG={email:"",linkedin:"",resume:""};
// --------------------------------
function lk(href,label,ph){return href?'<a class="go" href="'+href+'" target="_blank" rel="noopener">'+label+' ↗</a>':'<span class="ph">'+(ph||label+': add link')+'</span>'}
function proj(n,sub,desc,stack,feats,g,l){return '<h2>'+n+'</h2><div class="role">'+sub+'</div><p>'+desc+'</p><p class="stack">'+stack+'</p><ul class="l">'+feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul><div class="row">'+lk(g,'GitHub')+lk(l,'Live demo')+'</div>'}
export var C=[
{n:'Origin',c:0x38e1ff,h:'<p class="lab">Digital universe</p><h1>ADITYA<br>NEPAL</h1><div class="role">Full-Stack Developer | AI Enthusiast</div><p>I build practical software products, collaborative developer tools, scalable backend systems, and AI-powered applications.</p><div class="row">'+lk('https://github.com/adityanep1','GitHub')+lk(CFG.resume,'Resume','Resume: add file in CFG')+'</div>'},
{n:'About',c:0x8b5cf6,h:'<h2>Identity core</h2><p>Computer Science Engineering student at <b>Pandit Deendayal Energy University</b>, building full-stack products, real-time developer tools and AI systems.</p><ul class="l"><li><b>Interests</b> full-stack, backend engineering, distributed systems, cloud, applied AI, developer infrastructure</li><li><b>Objective</b> join an engineering team as a full-stack, backend or AI engineer</li></ul><div class="row">'+lk('https://github.com/adityanep1','github.com/adityanep1')+'</div>'},
{n:'Skills',c:0x3b82ff,h:'<h2>Technology constellation</h2><ul class="l"><li><b>Programming</b> Java, JavaScript, Python, C</li><li><b>Frontend</b> React.js, Next.js, Tailwind CSS, shadcn/ui</li><li><b>Backend</b> Node.js, Express.js, REST APIs</li><li><b>Databases</b> MongoDB, PostgreSQL, MySQL, Supabase</li><li><b>Tools</b> Socket.IO, Docker, Kubernetes, FastAPI, RAG, Git, GitHub, Postman</li></ul>'},
{n:'CollabCode',c:0x38e1ff,h:proj('CollabCode','Real-Time Code Collaboration Platform','Developers work together in shared coding rooms through a real-time editor.','React.js · Vite · Node.js · Express.js · MongoDB · Socket.IO · Monaco Editor · JWT',['JWT authentication, protected routes','Room creation and joining','Real-time collaborative editing (Monaco)','Code saving and code execution API integration'],'https://github.com/adityanep1/Code-Collaboration-Platform','https://codecollab-frontend-hzgf.onrender.com/')},
{n:'DealDrop',c:0x34f5a8,h:proj('DealDrop','Product Price Tracking Platform','Tracks product prices and emails you when they drop.','Next.js · React.js · Node.js · Supabase · Firecrawl · Resend',['Google OAuth authentication','Automated daily price checks','Historical price tracking','Email alerts on price drops'], 'https://github.com/adityanep1/dealdrop')},
{n:'KubePilot',c:0x3b82ff,h:proj('KubePilot','AI Kubernetes Troubleshooting Assistant','Troubleshooting help for Kubernetes, grounded in retrieved runbooks.','Python · FastAPI · RAG · Docker · Kubernetes',['AI-assisted Kubernetes troubleshooting','Runbook retrieval with a RAG architecture','Kubernetes troubleshooting tools','Reported 100% Recall@3 across 12 evaluation queries'], 'https://github.com/adityanep1/kubepilot', 'https://kubepilot-frontend.onrender.com/')},
{n:'Civic Platform',c:0xc084fc,h:proj('Civic Platform','Civic Complaint Management System','Citizens file complaints; staff manage them by category and priority.','Next.js · Express.js · PostgreSQL · Prisma',['Role-based and JWT authentication, password hashing','Complaint creation and management','Categories and priority handling','Backend API testing with Postman'])},
{n:'Experience',c:0x38e1ff,h:'<h2>Internship</h2><div class="role">6G &amp; AI Research Intern — Energy Saving Team</div><p class="stack">HNNOIX India Pvt. Ltd. · Gurugram · 20 May – 21 Jul 2026</p><ul class="l"><li>Researched AI-driven energy saving for 5G/6G; studied 3GPP TR 38.864 and TR 28.908</li><li>Explored Smart Sleep Modes, Massive MIMO, beamforming, DTN, ISAC and AI-assisted beam scheduling</li><li>Telecom patent research and documentation</li><li>Smart Sleep Mode proof of concept: Random Forest on synthetic traffic features (Python/Colab) plus a browser prototype</li></ul><p class="note">Research and prototyping only, not production deployment. No real-world savings were measured.</p>'},
{n:'Education',c:0x8b5cf6,h:'<h2>Education</h2><div class="role">B.Tech — Computer Science and Engineering</div><p>Pandit Deendayal Energy University (PDEU), Gujarat, India</p><ul class="l"><li><b>Expected graduation</b> 2027</li><li><b>CGPA</b> 7.21 / 10</li></ul>'},
{
  n: 'Contact',
  c: 0x38e1ff,
  h: `
    <h2>Let's build something great.</h2>

    <p>
      I am actively exploring software development,
      full-stack, backend and AI engineering opportunities.
      Feel free to reach out.
    </p>

    <div class="row">
      ${lk('https://github.com/adityanep1', 'GitHub')}
      ${lk('mailto:adityanepal666@gmail.com', 'Email')}
      ${lk(
        'https://www.linkedin.com/in/aditya-nepal-7a8b77333/',
        'LinkedIn'
      )}
    </div>
  `
}];