import { CareerDomain, CareerRole, MarketTrend, UserProfile } from './types';

export const DOMAINS: CareerDomain[] = [
  { id: 'tech', name: 'Technology', icon: 'Cpu', description: 'Software, AI, Cloud, and Infrastructure.' },
  { id: 'health', name: 'Healthcare', icon: 'Stethoscope', description: 'Medicine, Nursing, Biotech, and Health Tech.' },
  { id: 'business', name: 'Business & Finance', icon: 'Briefcase', description: 'Management, Finance, Marketing, and Strategy.' },
  { id: 'design', name: 'Creative & Design', icon: 'Palette', description: 'UI/UX, Graphic Design, Architecture, and Media.' },
];

export const ROLES: CareerRole[] = [
  {
    id: 'ai-eng',
    title: 'AI Solutions Engineer',
    domainId: 'tech',
    growthRate: 35,
    salaryRange: '$120k - $200k',
    description: 'Bridges the gap between AI research and practical business applications.',
    requiredSkills: [
      { name: 'Python', level: 85, demand: 'High' },
      { name: 'Machine Learning', level: 70, demand: 'High' },
      { name: 'System Design', level: 60, demand: 'Medium' }
    ],
    futureOutlook: 'Extremely high demand as companies integrate LLMs into workflows.'
  },
  {
    id: 'nurse-pract',
    title: 'Nurse Practitioner',
    domainId: 'health',
    growthRate: 45,
    salaryRange: '$110k - $160k',
    description: 'Provides advanced nursing services, often with more autonomy than registered nurses.',
    requiredSkills: [
      { name: 'Patient Care', level: 95, demand: 'High' },
      { name: 'Diagnostics', level: 80, demand: 'High' },
      { name: 'Telehealth', level: 65, demand: 'Medium' }
    ],
    futureOutlook: 'Steady growth due to aging population and shift to outpatient care.'
  },
  {
    id: 'fin-analyst',
    title: 'Financial Analyst',
    domainId: 'business',
    growthRate: 9,
    salaryRange: '$70k - $120k',
    description: 'Analyzes financial data to help businesses make investment decisions.',
    requiredSkills: [
      { name: 'Data Analysis', level: 80, demand: 'High' },
      { name: 'Excel/SQL', level: 90, demand: 'High' },
      { name: 'Risk Management', level: 70, demand: 'Medium' }
    ],
    futureOutlook: 'Stable, with increasing focus on ESG and sustainable finance.'
  }
];

export const TRENDS: MarketTrend[] = [
  { id: 't1', title: 'AI Integration', description: 'AI is becoming a core component across all sectors, not just tech.', impact: 'Positive', domainId: 'tech' },
  { id: 't2', title: 'Remote Healthcare', description: 'Telemedicine is expanding rapidly, creating new digital health roles.', impact: 'Positive', domainId: 'health' },
  { id: 't3', title: 'Sustainability Focus', description: 'Companies are hiring for "Green" roles to meet climate goals.', impact: 'Positive', domainId: 'business' }
];

export const INITIAL_USER: UserProfile = {
  name: 'Jordan Smith',
  mode: 'Student',
  interests: ['Technology', 'Design'],
  currentGoal: 'Explore AI and UI/UX careers',
  education: 'B.S. in Computer Science (Junior Year)',
  skills: [
    { name: 'Problem Solving', level: 75, demand: 'High' },
    { name: 'Communication', level: 60, demand: 'High' },
    { name: 'Basic Coding', level: 65, demand: 'Medium' }
  ],
  goals: [
    {
      id: 'g1',
      title: 'Master Prompt Engineering',
      description: 'Learn how to effectively communicate with LLMs for complex task automation.',
      term: 'Short-term',
      status: 'Active',
      type: 'Study',
      category: 'Skill Acquisition',
      isCurrentFocus: true
    },
    {
      id: 'g2',
      title: 'Secure a Summer Internship',
      description: 'Apply to at least 10 companies focusing on AI Solutions or Product Design.',
      term: 'Mid-term',
      status: 'Active',
      type: 'Career',
      category: 'Experience',
      isCurrentFocus: false
    },
    {
      id: 'g3',
      title: 'Become a Senior Product Architect',
      description: 'Lead large-scale systems design and mentor junior developers in a global firm.',
      term: 'Long-term',
      status: 'Active',
      type: 'Career',
      category: 'Role Change',
      isCurrentFocus: false
    },
    {
      id: 'g4',
      title: 'AWS Certified Solutions Architect',
      description: 'Complete the certification to validate cloud architecture skills.',
      term: 'Mid-term',
      status: 'Active',
      type: 'Study',
      category: 'Certification',
      isCurrentFocus: false
    }
  ]
};
