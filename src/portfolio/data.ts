export interface ExperienceItem {
    id: string;
    role: string;
    organization: string;
    period: string;
    status: string;
    highlights: string[];
    stack: string[];
}

export interface SkillCategory {
    category: string;
    code: string;
    accent: string;
    items: string[];
}

export interface ServiceItem {
    id: string;
    code: string;
    title: string;
    description: string;
    metrics: string;
}

export interface ProjectItem {
    num: string;
    id: string;
    title: string;
    subtitle: string;
    description: string;
    architecture: string[];
    stack: string[];
    accent: string;
    visualType: 'attendance' | 'college' | 'finance' | 'academic';
}

export const PERSONAL_INFO = {
    name: 'Akshay Melayil',
    title: 'Software Engineer | Full Stack Developer',
    specialisation: 'Backend Engineering, AI & Automation',
    location: 'Kerala, India',
    availability: 'Open to opportunities – Remote / Global',
    intro: 'AI-driven software engineer specialising in backend development, intelligent automation, academic infrastructure, cloud platforms and scalable digital systems.',
    photo: './images/akshay-profile.jpg',
    resumeUrl: './Akshay_Melayil_Resume.pdf',
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
    {
        id: 'mtm-it-admin',
        role: 'IT Administrator',
        organization: 'MTM College of Arts, Science & Commerce',
        period: '2025 – Present',
        status: 'ACTIVE NODE',
        highlights: [
            'Infrastructure management',
            'Academic technology systems',
            'Digital workflow automation',
            'IT operations and system administration',
        ],
        stack: ['Python', 'Django', 'PostgreSQL', 'Linux', 'Docker', 'Automation'],
    },
    {
        id: 'zoople-training',
        role: 'Python / Django Training',
        organization: 'Zoople Technologies',
        period: '2024 – 2025',
        status: 'COMPLETED',
        highlights: [
            'Backend development',
            'Django application development',
            'Database management',
        ],
        stack: ['Python', 'Django', 'PostgreSQL', 'REST APIs', 'Git'],
    },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        category: 'Backend',
        code: 'SYS.CORE',
        accent: '#00f0ff',
        items: ['Python', 'Django', 'FastAPI', 'Node.js'],
    },
    {
        category: 'Database',
        code: 'DATA.STORE',
        accent: '#38bdf8',
        items: ['PostgreSQL', 'Redis'],
    },
    {
        category: 'AI & ML',
        code: 'NEURAL.AI',
        accent: '#a855f7',
        items: ['TensorFlow', 'Scikit-learn', 'OpenCV'],
    },
    {
        category: 'Frontend',
        code: 'UI.CLIENT',
        accent: '#10b981',
        items: ['React', 'Next.js', 'TypeScript'],
    },
    {
        category: 'Styling',
        code: 'UI.STYLE',
        accent: '#06b6d4',
        items: ['Tailwind CSS'],
    },
    {
        category: 'Animation',
        code: 'MOTION.FX',
        accent: '#c084fc',
        items: ['Framer Motion', 'GSAP', 'Lenis'],
    },
    {
        category: 'Cloud & DevOps',
        code: 'INFRA.OPS',
        accent: '#3b82f6',
        items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    },
    {
        category: 'Other',
        code: 'ASYNC.RTC',
        accent: '#f59e0b',
        items: ['Celery', 'WebRTC'],
    },
];

export const CORE_SERVICES: ServiceItem[] = [
    {
        id: 'fullstack',
        code: 'SVC // 01',
        title: 'Full Stack Development',
        description: 'Production-ready web applications engineered with modern React/Next.js frontends and resilient Python/Node backends.',
        metrics: 'End-to-End Architecture',
    },
    {
        id: 'ai-eng',
        code: 'SVC // 02',
        title: 'AI Engineering',
        description: 'Computer vision, predictive analytics and intelligent automation pipelines built with OpenCV, TensorFlow and Scikit-learn.',
        metrics: 'Vision & Predictive ML',
    },
    {
        id: 'cloud-devops',
        code: 'SVC // 03',
        title: 'Cloud & DevOps',
        description: 'Deployment, containerisation and infrastructure management across AWS, Docker, Kubernetes and automated CI/CD.',
        metrics: 'Containerised & Scalable',
    },
    {
        id: 'backend-auto',
        code: 'SVC // 04',
        title: 'Backend Automation',
        description: 'Workflow automation and academic management systems powered by Django, FastAPI, Celery task queues and PostgreSQL.',
        metrics: 'Zero-Friction Workflows',
    },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
    {
        num: '01',
        id: 'ai-attendance',
        title: 'AI Attendance Monitoring',
        subtitle: 'Computer Vision & Biometric Pipeline',
        description:
            'Facial recognition attendance system using Python, OpenCV, Django and PostgreSQL.',
        architecture: [
            'Real-time camera frame ingestion & face detection via OpenCV',
            'Automated facial embedding comparison with confidence thresholding',
            'Django REST API recording timestamped logs into PostgreSQL',
            'Admin dashboard with live attendance heatmaps & CSV export',
        ],
        stack: ['Python', 'OpenCV', 'Django', 'PostgreSQL'],
        accent: '#00f0ff',
        visualType: 'attendance',
    },
    {
        num: '02',
        id: 'college-infra',
        title: 'College Management Infrastructure',
        subtitle: 'Enterprise Academic Operations Platform',
        description:
            'Academic management platform with administrative workflows and role-based access.',
        architecture: [
            'Granular RBAC separating Admin, Faculty, Staff and Student portals',
            'Asynchronous report generation & notification queues via Celery',
            'PostgreSQL schema optimised for multi-department academic records',
            'Dockerised multi-service deployment for predictable campus uptime',
        ],
        stack: ['Django', 'PostgreSQL', 'Celery', 'Docker'],
        accent: '#8b5cf6',
        visualType: 'college',
    },
    {
        num: '03',
        id: 'ai-finance',
        title: 'AI Finance Manager',
        subtitle: 'Predictive Analytics & Financial Intelligence',
        description:
            'Personal finance management with predictive analytics and automated financial insights.',
        architecture: [
            'Time-series expense forecasting & anomaly detection in Scikit-learn',
            'Automated transaction categorisation & budget burn-rate alerts',
            'Interactive React analytics UI backed by PostgreSQL aggregations',
            'Real-time monthly cashflow projections and savings recommendations',
        ],
        stack: ['Python', 'Scikit-learn', 'React', 'PostgreSQL'],
        accent: '#10b981',
        visualType: 'finance',
    },
    {
        num: '04',
        id: 'digital-academic',
        title: 'Digital Academic Systems',
        subtitle: 'Workflow & Document Infrastructure',
        description:
            'Educational workflow automation and document management infrastructure.',
        architecture: [
            'Type-safe TypeScript frontend paired with Django REST Framework',
            'Automated approval routing, digital archiving and audit trails',
            'Structured academic document indexing and rapid search filtering',
            'Streamlined campus administration replacing manual paperwork',
        ],
        stack: ['Python', 'Django REST', 'TypeScript'],
        accent: '#38bdf8',
        visualType: 'academic',
    },
];

export const RND_TRACKS = [
    {
        code: 'R&D // 01',
        title: 'AI-assisted academic systems',
        detail: 'Intelligent campus tooling combining computer vision, NLP helpers and automated institutional workflows.',
    },
    {
        code: 'R&D // 02',
        title: 'Backend automation pipelines',
        detail: 'Event-driven task orchestration with FastAPI, Django, Celery and Redis to eliminate repetitive manual operations.',
    },
    {
        code: 'R&D // 03',
        title: 'Smart dashboard infrastructure',
        detail: 'High-clarity real-time telemetry interfaces built with React, Next.js, TypeScript and WebRTC.',
    },
    {
        code: 'R&D // 04',
        title: 'Predictive analytics engines',
        detail: 'Forecasting and anomaly-detection models powered by TensorFlow and Scikit-learn.',
    },
    {
        code: 'R&D // 05',
        title: 'Scalable database architectures',
        detail: 'High-throughput relational & caching topologies on PostgreSQL, Redis, Docker and Kubernetes.',
    },
];

export const CONTACT_INFO = {
    email: 'akshaymelayil@gmail.com',
    github: 'https://github.com/akshaymelayil',
    githubLabel: 'github.com/akshaymelayil',
    linkedin: 'https://www.linkedin.com/in/akshay-m-452297211/',
    linkedinLabel: 'akshay-m-452297211',
    location: 'Kerala, India',
    availability: 'Remote / Global',
};

export const NAV_SECTIONS = [
    { id: 'home', num: '01', label: 'Home' },
    { id: 'about', num: '02', label: 'About' },
    { id: 'experience', num: '03', label: 'Experience' },
    { id: 'skills', num: '04', label: 'Skills' },
    { id: 'services', num: '05', label: 'Services' },
    { id: 'projects', num: '06', label: 'Projects' },
    { id: 'contact', num: '07', label: 'Contact' },
];
