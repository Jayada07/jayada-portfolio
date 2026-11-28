import resumePdf from '../Jayada_resume(UPDATED).pdf?url'

export const githubUrl = 'https://github.com/Jayada07'
export const linkedinUrl = 'https://www.linkedin.com/in/jayada-jodh-6b6a4832b/'
export const email = 'jodhjayada007@gmail.com'
export const phone = '+91 93710 84133'
export const phoneHref = 'tel:+919371084133'
export const resumeHref = resumePdf
export const githubUser = 'Jayada07'
export const portraitSrc = '/jayada-botanical-developer.png'

export const roles = ['AI & Data Science Enthusiast', 'Machine Learning Explorer', 'Software Developer'] as const

export const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Contact', id: 'contact' },
] as const

export const tickerItems = [
  'Python',
  'Java',
  'React',
  'Django',
  'FastAPI',
  'SQL',
  'Git',
  'Machine Learning',
] as const

export type SkillLevel = 'Advanced' | 'Working' | 'Exploring'

export const skillGroups = [
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python', level: 'Advanced' as SkillLevel, focus: 92 },
      { name: 'JavaScript', level: 'Working' as SkillLevel, focus: 78 },
      { name: 'TypeScript', level: 'Working' as SkillLevel, focus: 72 },
      { name: 'SQL', level: 'Working' as SkillLevel, focus: 80 },
    ],
  },
  {
    title: 'Web Development',
    icon: 'layers',
    skills: [
      { name: 'React', level: 'Working' as SkillLevel, focus: 82 },
      { name: 'Django', level: 'Working' as SkillLevel, focus: 80 },
      { name: 'FastAPI', level: 'Working' as SkillLevel, focus: 78 },
      { name: 'REST APIs', level: 'Working' as SkillLevel, focus: 84 },
    ],
  },
  {
    title: 'AI & Data',
    icon: 'brain',
    skills: [
      { name: 'Machine Learning', level: 'Advanced' as SkillLevel, focus: 88 },
      { name: 'Deep Learning', level: 'Working' as SkillLevel, focus: 74 },
      { name: 'Computer Vision', level: 'Working' as SkillLevel, focus: 76 },
      { name: 'CNN', level: 'Working' as SkillLevel, focus: 75 },
      { name: 'XGBoost', level: 'Working' as SkillLevel, focus: 82 },
      { name: 'Random Forest', level: 'Working' as SkillLevel, focus: 80 },
      { name: 'Pandas', level: 'Advanced' as SkillLevel, focus: 90 },
      { name: 'NumPy', level: 'Advanced' as SkillLevel, focus: 88 },
    ],
  },
  {
    title: 'Tools',
    icon: 'figma',
    skills: [
      { name: 'Git', level: 'Working' as SkillLevel, focus: 85 },
      { name: 'GitHub', level: 'Working' as SkillLevel, focus: 84 },
      { name: 'VS Code', level: 'Advanced' as SkillLevel, focus: 90 },
      { name: 'Figma', level: 'Working' as SkillLevel, focus: 70 },
    ],
  },
  {
    title: 'Core Computer Science',
    icon: 'database',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Working' as SkillLevel, focus: 78 },
      { name: 'OOP', level: 'Working' as SkillLevel, focus: 82 },
      { name: 'DBMS', level: 'Working' as SkillLevel, focus: 76 },
    ],
  },
] as const

export type ProjectCategory = 'AI/ML' | 'Web Development' | 'Software'

export const projects = [
  {
    id: 'univone',
    number: '01',
    title: 'UnivOne Smart Campus ERP',
    category: 'Software' as ProjectCategory,
    categories: ['Software', 'Web Development'] as ProjectCategory[],
    description:
      'A smart-campus management system with QR-code and geolocation-based attendance using the Haversine formula, student management and secure authentication.',
    details:
      'UnivOne is a campus operations product that connects attendance, student records and authentication in one place. Attendance uses QR codes plus geolocation, with the Haversine formula to verify that a student is actually on campus. The stack pairs a Django backend with a React interface so staff and students can move through everyday campus workflows without extra tools.',
    highlights: [
      'QR-code attendance with geolocation verification',
      'Haversine-based campus radius checks',
      'Student management and secure authentication',
    ],
    tags: ['Django', 'React'],
    tone: 'sage',
    github: null,
    demo: null,
    preview: 'erp',
  },
  {
    id: 'skinsense',
    number: '02',
    title: 'SkinSense AI',
    category: 'AI/ML' as ProjectCategory,
    categories: ['AI/ML'] as ProjectCategory[],
    description:
      'An AI-powered preliminary skin-disease assessment platform combining image analysis, symptom prediction, AI-generated explanations and a dermatologist locator.',
    details:
      'SkinSense AI was built during an IEEE EMBS Pune Section internship. It combines a ResNet-18 image model with an XGBoost symptom module that reached 93.3% testing accuracy, then uses LLM + RAG to explain findings in plain language and help users locate a dermatologist. The product is a React and FastAPI pipeline from image upload to structured, explainable output.',
    highlights: [
      'ResNet-18 image analysis for skin conditions',
      'XGBoost symptom prediction at 93.3% test accuracy',
      'LLM + RAG explanations and dermatologist locator',
    ],
    tags: ['React', 'FastAPI', 'ResNet-18', 'XGBoost', 'LLM + RAG'],
    tone: 'blush',
    github: null,
    demo: null,
    preview: 'ai',
  },
  {
    id: 'edubridge',
    number: '03',
    title: 'EduBridge',
    category: 'Web Development' as ProjectCategory,
    categories: ['Web Development'] as ProjectCategory[],
    description:
      'An adaptive teacher-training platform for personalized learning, recommendations and performance tracking with responsive interfaces and analytics dashboards.',
    details:
      'EduBridge is a teacher-training product focused on personalization. It recommends learning paths, tracks performance, and surfaces progress through analytics dashboards. The work emphasizes responsive web interfaces and REST APIs so training content stays usable across devices.',
    highlights: [
      'Personalized learning paths and recommendations',
      'Performance tracking for trainees',
      'Responsive interfaces with analytics dashboards',
    ],
    tags: ['Web Development', 'REST APIs'],
    tone: 'gold',
    github: null,
    demo: null,
    preview: 'web',
  },
  {
    id: 'drivelegal',
    number: '04',
    title: 'DriveLegal',
    category: 'Software' as ProjectCategory,
    categories: ['Software'] as ProjectCategory[],
    description:
      'A mobile application prototype developed during a Road Safety Hackathon, focused on road-safety awareness and accessibility.',
    details:
      'DriveLegal began as a Road Safety Hackathon prototype. It is a Flutter mobile experience designed to make road-safety guidance clearer and more accessible, with an emphasis on usable flows rather than dense legal copy.',
    highlights: [
      'Built during a Road Safety Hackathon',
      'Flutter prototype for mobile accessibility',
      'Focused on awareness and practical guidance',
    ],
    tags: ['Flutter'],
    tone: 'forest',
    github: null,
    demo: null,
    preview: 'mobile',
  },
] as const

export const experiences = [
  {
    date: '2026',
    role: 'Digital Platform Coordinator',
    organization: 'TEDxPCU 2026',
    description:
      'Coordinated the Digital Platform Team, contributed to a working event website and supported the digital platform work that established the event’s online presence.',
    tags: ['Team Coordination', 'Web Development'],
  },
  {
    date: 'June 2026',
    role: 'AI/ML Intern',
    organization: 'IEEE EMBS Pune Section',
    description:
      'Developed SkinSense AI using React, FastAPI and ResNet-18. Integrated an XGBoost symptom-prediction module with 93.3% testing accuracy and LLM + RAG disease explanations.',
    tags: ['React', 'FastAPI', 'ResNet-18', 'XGBoost', 'LLM + RAG'],
  },
  {
    date: 'Feb 2026 — Mar 2026',
    role: 'AI & Data Science Intern',
    organization: 'SyntecxHub',
    description:
      'Developed machine-learning solutions using regression, clustering and recommendation-system techniques, with data preprocessing, feature engineering and model evaluation.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
] as const

export const activities = [
  {
    role: 'Secretary',
    organization: 'Hackers Unity Club',
    text: 'Supporting collaboration, coordination and an active technical community at Pimpri Chinchwad University.',
    icon: 'users',
  },
  {
    role: 'Newsletter Head',
    organization: 'IEEE Student Branch',
    text: 'Managed the planning, design and publication of the student newsletter.',
    icon: 'message',
  },
] as const

export const education = [
  {
    school: 'Pimpri Chinchwad University',
    degree: 'B.Tech, CSE (AI & Data Science)',
    date: 'August 2024 — Present',
    location: 'Pune, Maharashtra',
  },
  {
    school: 'Mauli Jr. College of Science',
    degree: 'HSC (Science)',
    date: '81.83%',
    location: 'Akola, Maharashtra',
  },
  {
    school: "Saint Paul's Academy",
    degree: 'SSC',
    date: '92.6%',
    location: 'Hiwarkhed (Rup), Maharashtra',
  },
] as const

export const stats = [
  { value: 8.48, suffix: '', decimals: 2, label: 'Current CGPA' },
  { value: 4, suffix: '', decimals: 0, label: 'Featured Projects' },
  { value: 2, suffix: '', decimals: 0, label: 'AI/ML Internships' },
  { value: 93.3, suffix: '%', decimals: 1, label: 'Model Test Accuracy' },
] as const

export const scores = [
  ['8.48', 'Current CGPA'],
  ['9.38', 'Semester 4 SGPA'],
  ['81.83%', 'HSC'],
  ['92.6%', 'SSC'],
] as const

export const pythonSnippet = `from pathlib import Path

class Engineer:
    def __init__(self, name: str):
        self.name = name
        self.stack = ["Python", "ML", "React"]

    def ship(self, idea: str) -> str:
        return f"{self.name} is building {idea}"

jayada = Engineer("Jayada Ashutosh Jodh")
print(jayada.ship("useful AI products"))`
