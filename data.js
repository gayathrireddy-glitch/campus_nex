/* Shared static demo data used to render cards, tables and charts.
   Anything user-generated (auth, chat, workspace text tools) is real and
   computed in the browser — see auth.js, chatbot.js and workspace.js. */

const ICONS = {
  translate:'<path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3"/>',
  map:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v6M12 13l-6 4M12 13l6 4"/>',
  quiz:'<path d="M9 9a3 3 0 116 0c0 2-3 2-3 5"/><circle cx="12" cy="17.5" r=".6" fill="currentColor"/><rect x="3" y="3" width="18" height="18" rx="3"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  team:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-3.3 3-6 7-6s7 2.7 7 6M15.5 14c2.8.2 5 2.3 5.5 5.5"/>',
  research:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  mentor:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  resume:'<path d="M6 2h9l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z"/><path d="M9 13h6M9 17h6M9 9h2"/>',
  skill:'<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/>',
  bolt:'<path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>',
  forum:'<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  projects:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
  admin:'<path d="M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4z"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  logout:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  bell:'<path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  upload:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  doc:'<path d="M6 2h9l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z"/>',
  check:'<path d="M20 6L9 17l-5-5"/>',
};

const FEATURES = [
  {icon:'translate', title:'AI Notes Translator', desc:'Upload notes and translate them into multiple languages, preserving structure.', tag:'Language'},
  {icon:'video', title:'AI Video Generator', desc:'Convert PDFs and notes into short educational video scripts and scenes.', tag:'Media'},
  {icon:'map', title:'AI Mind Map Generator', desc:'Generate clean, visual knowledge maps from your notes to see the big picture.', tag:'Visual'},
  {icon:'quiz', title:'AI Quiz Generator', desc:'Automatically create MCQs and flashcards from any text you paste in.', tag:'Practice'},
  {icon:'calendar', title:'AI Study Planner', desc:'Generate a personalized study schedule that adapts to your deadlines and pace.', tag:'Planning'},
  {icon:'team', title:'AI Team Builder', desc:'Find the perfect teammates based on skills, availability, and shared interests.', tag:'Collab'},
  {icon:'research', title:'AI Research Assistant', desc:'Discover papers, summarize findings, and identify open research gaps.', tag:'Research'},
  {icon:'mentor', title:'AI Mentor', desc:'Ask academic and career questions and get grounded, conversational answers.', tag:'Guidance'},
  {icon:'resume', title:'AI Resume Analyzer', desc:'Get a detailed review of your resume with concrete, actionable suggestions.', tag:'Career'},
  {icon:'skill', title:'AI Skill Recommendation', desc:'See exactly what to learn next based on your career goals and market trends.', tag:'Growth'},
];

const COLLAB = [
  {icon:'briefcase', title:'Project Marketplace', desc:'Post projects or apply to join ones that match your skills.', stat:'320 open projects'},
  {icon:'research', title:'Research Groups', desc:'Collaborate on papers and experiments with peers and faculty.', stat:'88 active groups'},
  {icon:'bolt', title:'Hackathons', desc:'Join or host hackathons with AI-matched teams.', stat:'14 this month'},
  {icon:'forum', title:'Communities', desc:'Topic-based spaces to learn, share, and grow together.', stat:'1,200+ members'},
  {icon:'forum', title:'Discussion Forums', desc:'Ask questions and get answers from students worldwide.', stat:'6,400 threads'},
  {icon:'team', title:'Peer Learning', desc:'Study groups matched by course, pace, and goals.', stat:'2,100 sessions/wk'},
  {icon:'mentor', title:'Mentorship', desc:'Get paired with alumni and industry mentors.', stat:'640 mentors'},
  {icon:'skill', title:'Skill Exchange', desc:'Trade skills — teach what you know, learn what you need.', stat:'980 swaps made'},
];

const INNOVATION = [
  {n:'01', title:'AI Knowledge Graph', desc:'Every note, paper, and skill connected into one living map of what you know.'},
  {n:'02', title:'Digital Portfolio', desc:'A living portfolio that updates itself as you build, learn, and achieve.'},
  {n:'03', title:'Project Timeline', desc:'Visual timelines that keep every collaborator aligned on milestones.'},
  {n:'04', title:'Research Collaboration', desc:'Co-author, review, and share findings with your research group.'},
  {n:'05', title:'Innovation Hub', desc:'A launchpad for hackathons, prototypes, and early-stage student ventures.'},
  {n:'06', title:'Career Roadmap', desc:'A dynamic path from where you are to where your dream role begins.'},
  {n:'07', title:'Academic Analytics', desc:'Deep insight into performance trends across every course you take.'},
  {n:'08', title:'Learning Intelligence', desc:'The system learns how you learn best — and adapts everything around it.'},
];

const TESTIMONIALS = {
  students:[
    {name:'Maya Chen', role:'CS Junior, Nexus University', text:'The AI Study Planner rebuilt my whole semester in one click. I actually trust my schedule now.'},
    {name:'Diego Ramirez', role:'Mechanical Eng, State Tech', text:'Found my hackathon team through the AI Team Builder — we placed 2nd nationally.'},
    {name:'Priya Nair', role:'Biology Sophomore', text:'The Research Assistant found gaps in my lit review I would have missed for weeks.'},
  ],
  faculty:[
    {name:'Dr. Elena Kovacs', role:'Professor, Computer Science', text:'My students come to office hours with sharper questions since they started using the Mentor tool.'},
    {name:'Dr. Samuel Osei', role:'Dept. Chair, Biomedical Eng', text:'Academic analytics gave our department visibility we simply did not have before.'},
    {name:'Dr. Wren Ashby', role:'Research Advisor', text:'Research collaboration across labs finally feels seamless instead of scattered across email.'},
  ],
  recruiters:[
    {name:'Jordan Blake', role:'Talent Lead, Nimbus Labs', text:'Digital portfolios give us a real signal on ability — far better than a static resume.'},
    {name:'Hannah Osei', role:'University Relations, Verdant', text:'We source more qualified interns from Campus Nexus AI than any other channel.'},
    {name:'Tomas Rivera', role:'Recruiter, Skyline Systems', text:'The skill graph makes shortlisting candidates faster and noticeably more accurate.'},
  ],
};

const PRICING = [
  {name:'Free Student', price:'$0', period:'/forever', featured:false, items:['5 AI actions per day','Basic study planner','Join up to 3 communities','Standard dashboard']},
  {name:'Premium', price:'$9', period:'/month', featured:true, items:['Unlimited AI actions','Full workspace (video, quiz, mind map)','Priority team matching','Advanced analytics & portfolio']},
  {name:'University', price:'Custom', period:'/campus', featured:false, items:['Admin dashboard & analytics','SSO + LMS integration','Dedicated success manager','Custom AI model tuning']},
];

const FAQS = [
  {q:'Is Campus Nexus AI free to use?', a:'Yes — the Free Student plan gives you core AI tools and community access at no cost, forever.'},
  {q:'How does the sign up and login work?', a:'Accounts are created and stored securely in your own browser for this demo — create an account once and log back in any time on the same device.'},
  {q:'Can my university get an institutional plan?', a:'Yes, our University plan includes SSO, admin analytics, and dedicated onboarding support.'},
  {q:'Is my data and research kept private?', a:'Your notes, chats, and research stay on your device in this demo build and are never sent to a third-party server.'},
  {q:'Can I use this for group hackathons?', a:'Absolutely — the Team Builder and Project Marketplace are built specifically for hackathons and group work.'},
];

const PROJECTS = [
  {title:'AI Study Buddy App', desc:'Mobile app that quizzes you using spaced repetition + AI.', tags:['React Native','AI/ML'], members:4, progress:64},
  {title:'Campus Sustainability Tracker', desc:'Dashboard tracking carbon footprint across campus buildings.', tags:['Data Viz','Sustainability'], members:3, progress:38},
  {title:'Peer Tutoring Marketplace', desc:'Connect students who need help with those who can teach it.', tags:['Full-stack','Marketplace'], members:5, progress:82},
  {title:'Research Paper Summarizer', desc:'Browser extension that summarizes any paper on demand.', tags:['NLP','Extension'], members:2, progress:55},
  {title:'Smart Lecture Notes', desc:'Auto-transcribe and organize lecture audio into structured notes.', tags:['Speech AI'], members:4, progress:71},
  {title:'CampusVR Orientation', desc:'A VR walkthrough for incoming freshmen.', tags:['VR','3D'], members:6, progress:20},
];

const COMMUNITIES = [
  {title:'ML for Healthcare', desc:'Applying machine learning to real clinical datasets.', members:'1,240 members', tag:'Research'},
  {title:'Frontend Wizards', desc:'Weekly builds, code reviews, and design critiques.', members:'2,010 members', tag:'Dev'},
  {title:'Startup Founders Circle', desc:'For students building their first company.', members:'860 members', tag:'Entrepreneurship'},
  {title:'AI Ethics Roundtable', desc:'Discussing responsible AI in academia and industry.', members:'540 members', tag:'Ethics'},
  {title:'Global Hackathon Squad', desc:'Team up across campuses for international hackathons.', members:'3,300 members', tag:'Hackathon'},
  {title:'Design Systems Guild', desc:'Sharing components, tokens, and product craft.', members:'910 members', tag:'Design'},
];

const RESEARCH_GROUPS = [
  {title:'Quantum Computing Circle', field:'Physics', members:12},
  {title:'NLP for Low-Resource Languages', field:'Computer Science', members:18},
  {title:'Sustainable Materials Lab', field:'Materials Science', members:9},
];

const RESEARCH_PAPERS = [
  {title:'Attention Is All You Need — revisited', meta:'Cited 4,200x · Transformer architectures', match:'98% match'},
  {title:'Graph Neural Networks for Drug Discovery', meta:'Nature Comp. Science, 2025', match:'91% match'},
  {title:'Identifying Research Gaps with LLMs', meta:'ArXiv preprint', match:'87% match'},
];

const ADMIN_USERS = [
  {name:'Maya Chen', uni:'Nexus University', actions:214, plan:'Premium', status:'Active'},
  {name:'Diego Ramirez', uni:'State Tech', actions:98, plan:'Free', status:'Active'},
  {name:'Priya Nair', uni:'Riverdale College', actions:342, plan:'Premium', status:'Active'},
  {name:'Tomas Rivera', uni:'Nexus University', actions:12, plan:'Free', status:'Inactive'},
  {name:'Hannah Osei', uni:'Skyline Institute', actions:187, plan:'University', status:'Active'},
];

const WEEK_CHART = [40,65,50,80,60,90,72];
