// Edit this file to update the site. Do not add confidential or unpublished material.
export const profile = {
  name: 'Roshane Taylor',
  title: 'Cybersecurity Researcher',
  affiliation: 'Augusta University',
  location: 'Augusta, Georgia, United States',
  email: 'rostaylor@augusta.edu',
  teachingEmail: 'roshane.taylor@faculty.umgc.edu',
  links: [
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/roshane-taylor-70a236321/' },
    { label: 'ORCID', icon: 'orcid', url: 'https://orcid.org/0009-0004-4120-367X' },
    { label: 'GitHub', icon: 'github', url: 'https://github.com/rataylo4' }
  ],
  roles: ['Ph.D. Student, Computer and Cyber Sciences', 'CyberCorps® Scholarship for Service Scholar', 'Adjunct Professor of Cyber Operations', 'Retired U.S. Army Cyber Operations Officer'],
  // Replace null with '/headshot.webp' after providing an approved portrait.
  photo: '/headshot.webp',
  summary: 'Roshane\'s research examines how heterogeneous cyber-physical and connected systems can be assessed for cybersecurity vulnerabilities while respecting safety, evidence integrity, and real-world operational constraints.',
  bio: [
    "Roshane Taylor is a cybersecurity researcher, educator, and retired U.S. Army Cyber Operations Officer. He is pursuing a Ph.D. in Computer and Cyber Sciences at Augusta University, where he serves as a Graduate Research Assistant. He also serves as an Adjunct Assistant Professor at the University of Maryland Global Campus and is a CyberCorps® Scholarship for Service scholar.",
    "Roshane earned his Master of Science in Information Technology and Management with a concentration in Cybersecurity from the University of North Carolina at Greensboro and his Bachelor of Science in Information System Security, graduating Summa Cum Laude, from American Military University.",
    "Prior to pursuing his doctoral studies, Roshane served in the United States Army, where his professional experience encompassed defensive cyberspace operations, cyber threat analysis, operational planning, technical leadership, and organizational training. His background bridges military cyber operations, academic research, and cybersecurity education.",
    "His research focuses on the security assessment of heterogeneous cyber-physical systems (CPS) and Extended Internet of Things (XIoT) environments, encompassing the Internet of Medical Things (IoMT), Industrial Internet of Things (IIoT), and operational technology (OT). His research interests include safety-aware security assessment, configuration-state integrity and recovery, AI-assisted cybersecurity assessment, and experimental reproducibility.",
    "Roshane's research emphasizes scientifically rigorous, evidence-driven methodologies that account for the safety and operational constraints of real-world systems. His work has been accepted and presented at the 2026 Annual Computer Security Applications Conference (ACSAC), and he has delivered an invited presentation at the Learning from Authoritative Security Experiment Results (LASER) Workshop.",
    "His broader professional interests include critical infrastructure protection, applied cybersecurity research, cybersecurity education, and advancing secure and resilient systems in support of national security and public service."
  ]
};
export const research = [
  { title: 'Heterogeneous CPS & XIoT security', description: 'Security assessment across diverse connected, embedded, and cyber-physical environments with different interfaces, architectures, and operational constraints.' },
  { title: 'Safety-aware security assessment', description: 'Developing ways to investigate vulnerabilities and validate findings without compromising critical system functions or operational safety.' },
  { title: 'Evidence and reproducibility', description: 'Methods for collecting defensible evidence, documenting limitations, and enabling repeatable, reproducible, and reusable cybersecurity experiments.' },
  { title: 'Configuration-state integrity & recovery', description: 'Exploring how security-relevant configuration states can be evaluated and how systems can recover within operational and safety requirements.' },
  { title: 'AI-assisted assessment', description: 'Investigating human-guided AI techniques to support systematic cybersecurity analysis and evidence-grounded decision-making.' }
];
export const domains = [
  {
    "title": "IoMT",
    "description": "Internet of Medical Things — connected medical systems and devices.",
    "examples": "Ultrasound systems, infusion pumps, patient monitors, and wearable medical sensors."
  },
  {
    "title": "IIoT",
    "description": "Industrial Internet of Things — connected industrial components and systems.",
    "examples": "Industrial IoT gateways, smart sensors, connected industrial actuators, and condition-monitoring devices."
  },
  {
    "title": "OT",
    "description": "Operational technology — systems and devices that monitor or interact with physical environments.",
    "examples": "Programmable logic controllers (PLCs), human–machine interfaces (HMIs), networked radiation detection instruments, and thermal imaging systems."
  }
];
export const publications = [
  { year: 2026, type: 'Conference paper', status: 'Accepted and presented; proceedings forthcoming', title: 'Safety-Aware Security Assessment of a Fielded Radiation Detection Device: The FLIR identiFINDER2', venue: 'Annual Computer Security Applications Conference (ACSAC)', location: 'Los Angeles, California', url: null },
  { year: 2026, type: 'Invited presentation', status: 'Presented', title: 'Safety-Aware Security Assessment of the FLIR identiFINDER2: Lessons from Fielded Device Security Testing', venue: 'Learning from Authoritative Security Experiment Results (LASER) Workshop', location: 'Los Angeles, California', url: null }
];
export const education = [
  {period:'2025–Present', title:'Ph.D. in Computer and Cyber Sciences (Cyber Security)', org:'Augusta University', detail:'Doctoral studies and cybersecurity research.'},
  {period:'May 2021', title:'M.S. in Information Technology & Management', org:'University of North Carolina at Greensboro', detail:'Cybersecurity concentration · GPA 3.80/4.00.'},
  {period:'May 2019', title:'B.S. in Information System Security', org:'American Military University', detail:'Summa Cum Laude · GPA 3.92/4.00.'}
];
export const career = [
  {period:'2025–Present', title:'Graduate Research Assistant', org:'Augusta University', detail:'Develop and evaluate reproducible, safety-aware assessment methods for heterogeneous connected and cyber-physical systems.'},
  {period:'2025–Present', title:'Adjunct Professor, Cyber Operations', org:'University of Maryland Global Campus', detail:'Teach applied cybersecurity and technical evidence reporting.'},
  {period:'2021–2025', title:'Cyber Operations Officer', org:'United States Army', detail:'Led and planned defensive cyberspace operations, threat analysis, technical planning, and operational readiness.'},
  {period:'2020', title:'Cybersecurity Analyst Intern', org:'UNC Greensboro, Information Technology Services', detail:'Supported security improvement initiatives and evaluated solutions aligned with ISO/IEC 27002.'},
  {period:'2019–2021', title:'Personnel Training Officer', org:'United States Army', detail:'Organizational training, planning and mentoring.'},
  {period:'2017–2019', title:'Lead Operations Specialist', org:'United States Army', detail:'Operational planning and coordination.'},
  {period:'2013–2017', title:'Infantry Team Leader', org:'United States Army', detail:'Team coordination, risk management and operational planning.'}
];

export const honors = [
  {
    category: 'Academic recognition',
    title: 'CyberCorps® Scholarship for Service',
    org: 'National Science Foundation-funded program, Augusta University',
    period: '2026–Present',
    detail: 'Selected as a scholarship recipient supporting cybersecurity education and public service.'
  },
  {
    category: 'Military recognition',
    title: 'Army Green to Gold — Active-Duty Option',
    org: 'United States Army',
    period: '2019',
    detail: 'Selected for the competitive enlisted-to-officer development pathway.'
  },
  {
    category: 'Military recognition',
    title: 'Expert Infantryman Badge (EIB)',
    org: 'United States Army',
    period: '',
    detail: 'Recognition of infantry proficiency and professional excellence.'
  },
  {
    category: 'Military recognition',
    title: 'Airborne and Air Assault Qualifications',
    org: 'United States Army',
    period: '',
    detail: 'Successful completion of specialized military qualification courses.'
  }
];

export const service = [
  {
    title: 'Academic & Research Mentorship',
    detail: 'Supporting student development, cybersecurity education, and research collaboration.'
  },
  {
    title: 'Project Life Augusta',
    detail: 'Community outreach and volunteer service.'
  },
  {
    title: 'U.S. Army Child & Youth Services',
    detail: 'Former Volunteer Sports Coach — supporting youth development, teamwork, and community engagement.'
  }
];

export const training = [
  'CompTIA Security+, Network+, and A+ (earned 2019)',
  'Cisco Certified Network Associate (earned 2020)',
  'U.S. Army Cyber Operations Officer Course (2022)',
  'Senior Host Analyst and Senior Network Analyst training (2023)'
];

export const artifacts = [{
  title:'ACSAC 2026 Artifact — FLIR identiFINDER2 Security Assessment',
  authors:'Roshane Taylor, Michael Nowatkowski, Anthony Rizi',
  published:'October 20, 2026', version:'v1.0.0',
  description:'Public research package supporting evidence traceability, documentation and deterministic static verification of the associated operational technology security assessment. It does not reproduce the original physical-device experiments.',
  zenodo:'https://zenodo.org/records/23507383',
  github:'https://github.com/rataylo4/flir-identifinder2-acsac26-artifact'
}];
