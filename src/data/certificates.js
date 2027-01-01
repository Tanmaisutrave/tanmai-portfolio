// Certifications & Achievements data
// Structure:
//   achievements – notable awards and recognitions
//   certifications – professional courses and credentials
// Certificates.jsx maps through both arrays automatically.

export const achievements = [
  {
    id: 'ach-1',
    title: 'Winner – Data Analytics Workshop Carnival 2.0',
    organization: 'Centre for Innovation & Entrepreneurship (CIE)',
    organizationSub: 'MLR Institute of Technology',
    completedDate: 'April 10–11, 2026',
    certificateImage: '/workshop-carnival-2.0.jpg',
    type: 'Achievement',
    status: 'Winner',
    description:
      'Secured the Winner position in the Data Analytics domain during Workshop Carnival 2.0 conducted by the Centre for Innovation and Entrepreneurship (CIE), MLR Institute of Technology. Demonstrated strong analytical thinking, data interpretation, problem-solving abilities, and presentation skills while working on real-world analytical challenges. Recognized for innovation, teamwork, and outstanding overall performance throughout the event.',
    skills: [
      'Data Analytics',
      'Analytical Thinking',
      'Problem Solving',
      'Data Interpretation',
      'Presentation Skills',
      'Team Collaboration',
    ],
  },
];

export const certifications = [
  {
    id: 'cert-7',
    title: 'Claude 101',
    subtitle: 'Artificial Intelligence / Generative AI',
    organization: 'Anthropic – Claude Academy',
    icon: 'anthropic',
    type: 'Course Completion',
    // TODO: Set completedDate to the actual completion date shown on your Claude 101 certificate.
    completedDate: null,
    credentialUrl: 'https://academy.claude.com/verify/7eaf107098ea756d762ae2802800a291',
    description:
      'Completed the Claude 101 course from Anthropic’s Claude Academy, covering Claude AI fundamentals, prompt engineering, AI workflows, Claude Projects, Claude Skills, and AI-powered Artifacts.',
    skills: [
      'Claude AI',
      'Prompt Engineering',
      'AI Workflows',
      'Claude Projects',
      'Claude Skills',
      'AI-powered Artifacts',
    ],
  },
  {
    id: 'cert-1',
    title: 'Introduction to Microsoft Excel',
    subtitle: null,
    organization: 'Microsoft | Simplilearn SkillUp',
    type: 'Professional Certification',
    completedDate: null,
    credentialUrl: 'https://simpli-web.app.link/e/XG2IeW43j9b',
    description:
      'Successfully completed a professional course covering Microsoft Excel fundamentals including spreadsheet management, formulas, charts, reporting, and basic data analysis techniques.',
    skills: [
      'Microsoft Excel',
      'Spreadsheet Management',
      'Reporting',
      'Data Analysis',
    ],
  },
  {
    id: 'cert-2',
    title: 'Data Science & Analytics',
    subtitle: null,
    organization: 'HP LIFE',
    type: 'Professional Certification',
    completedDate: null,
    credentialUrl: 'https://www.life-global.org/certificate/40bc2927-5bc3-4145-b09a-24aaf87efd23',
    description:
      'Successfully completed a professional course covering data science concepts, analytical methodologies, business problem-solving, and data-driven decision making.',
    skills: [
      'Data Science',
      'Analytics',
      'Business Intelligence',
      'Problem Solving',
    ],
  },
  {
    id: 'cert-3',
    title: 'Microsoft Applied Skills',
    subtitle: 'Generate Reports with AI Research Agents',
    organization: 'Microsoft',
    type: 'Applied Skills Certification',
    completedDate: null,
    credentialUrl: 'https://learn.microsoft.com/en-gb/users/tanmaisutrave-1881/credentials/fbcaf8319c73a5d',
    description:
      'Successfully earned the Microsoft Applied Skills certification by demonstrating practical knowledge of AI-powered research agents for information gathering, report generation, prompt engineering, AI-assisted content creation, and business productivity.',
    skills: [
      'Generative AI',
      'Prompt Engineering',
      'AI Research',
      'Business Productivity',
      'Microsoft AI',
    ],
  },
  {
    id: 'cert-4',
    title: 'TCS iON Career Edge – Young Professional',
    subtitle: null,
    organization: 'TCS iON',
    type: 'Professional Development Program',
    completedDate: 'May 2026 – June 2026',
    description:
      'Completed a professional development program focused on workplace readiness, communication skills, interview preparation, resume writing, business etiquette, IT foundations, problem-solving, and Artificial Intelligence fundamentals.',
    skills: [
      'Communication',
      'Interview Preparation',
      'Resume Writing',
      'Business Etiquette',
      'Problem Solving',
      'Artificial Intelligence',
    ],
  },
  {
    id: 'cert-5',
    title: 'MongoDB Overview: Core Concepts and Architecture',
    subtitle: null,
    organization: 'MongoDB',
    icon: 'mongodb',
    type: 'Professional Certification',
    completedDate: 'December 2026',
    credentialUrl: 'https://www.credly.com/badges/27ff185e-faa0-4704-af98-885b59283acb',
    description:
      'Earned the MongoDB Overview: Core Concepts and Architecture credential from MongoDB, covering core document database concepts, data modeling, and MongoDB architecture.',
    skills: [
      'MongoDB',
      'NoSQL',
      'Document Database',
      'Database Architecture',
    ],
  },
  {
    id: 'cert-6',
    title: 'Building RAG Apps Using MongoDB',
    subtitle: null,
    organization: 'MongoDB',
    icon: 'mongodb',
    type: 'Professional Certification',
    completedDate: null,
    credentialUrl: 'https://www.credly.com/badges/35647382-7786-442d-a447-02d706ce108a',
    description:
      'Earned the Building RAG Apps Using MongoDB credential from MongoDB, validating knowledge of building Retrieval-Augmented Generation (RAG) applications with MongoDB, integrating vector search, optimizing retrieval workflows, and enhancing LLM-powered applications.',
    skills: [
      'MongoDB',
      'Retrieval-Augmented Generation (RAG)',
      'AI Applications',
      'Database Management',
    ],
  },
  {
    id: 'cert-8',
    title: 'ServiceNow Co-Innovation Day – Certificate of Participation',
    subtitle: 'Team 123 · WELLORA',
    organization: 'ServiceNow (EIC Engagement Team)',
    icon: 'servicenow',
    type: 'Hackathon Participation',
    completedDate: '15 December 2026',
    certificateImage: '/servicenow-co-innovation-day.jpg',
    description:
      'Awarded a Certificate of Participation as part of Team 123 for taking part in ServiceNow Co-Innovation Day on 15 December 2026, recognized for creativity, teamwork, and fresh ideas while developing WELLORA, a full-stack student wellbeing and counselling platform.',
    skills: [
      'Team Collaboration',
      'Hackathon Prototyping',
      'Full Stack Development',
      'React & FastAPI',
      'Problem Solving',
    ],
  },
];

// Default export keeps backward compatibility if anything imports the file directly
const certificates = { achievements, certifications };
export default certificates;
