export interface ExperienceItem {
    id: string;
    role: string;
    organization: string;
    period: string;
    location: string;
    status: string;
    highlights: string[];
    stack: string[];
}

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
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
    visualType:
        | 'college'
        | 'attendance'
        | 'finance'
        | 'academic'
        | 'furniture'
        | 'portfolio';
}

export const PERSONAL_INFO = {
    name: 'Akshay M',
    fullName: 'Akshay M',
    title: 'IT Administrator',
    specialisation: 'Windows Systems · Networking · Infrastructure & Web',
    location: 'Malappuram, Kerala, India',
    availability: 'Open to opportunities – IT Operations & Systems',
    intro: 'IT Administrator with hands-on experience managing Windows systems, user accounts, networks, website administration, and technical support in an educational institution. Skilled in Windows administration, LAN/WAN troubleshooting, hardware support, SQL reporting, and system maintenance.',
    photo: './images/akshay-profile.jpg',
    resumeUrl: './Akshay_Melayil_Resume.pdf',
};

export const EDUCATION: EducationItem = {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'APJ Abdul Kalam Technological University',
    period: '2020 – 2024',
};

export const LANGUAGES = ['English', 'Malayalam', 'Tamil', 'Hindi'];

export const CERTIFICATES = [
    { name: 'Google IT Support', issuer: 'Google', code: 'CERT // 01' },
    { name: 'Microsoft Windows Administration', issuer: 'Microsoft', code: 'CERT // 02' },
    { name: 'Cisco Networking Basics', issuer: 'Cisco', code: 'CERT // 03' },
    { name: 'Cisco Introduction to Cybersecurity', issuer: 'Cisco', code: 'CERT // 04' },
    { name: 'Linux Essentials', issuer: 'LPI / Cisco', code: 'CERT // 05' },
    { name: 'Microsoft Azure Fundamentals (AZ-900)', issuer: 'Microsoft', code: 'CERT // 06' },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
    {
        id: 'mtm-it-admin',
        role: 'IT Administrator',
        organization: 'MTM College of Arts & Science',
        period: '2025 – Present',
        location: 'Malappuram, Kerala',
        status: 'ACTIVE NODE',
        highlights: [
            'Supported IT infrastructure for 500+ students and 30+ faculty members.',
            'Maintained 40+ desktops, laptops, and peripherals, reducing downtime through preventive maintenance.',
            'Managed 530+ user accounts and access permissions across institutional systems.',
            'Installed and configured Windows operating systems, applications, and drivers on 50+ systems.',
            'Configured campus LAN, internet connectivity, routers, and switches serving multiple departments.',
            'Resolved 30–50 technical support requests per month, achieving rapid issue resolution.',
            'Performed scheduled backups, software patching, and antivirus updates to maintain system security.',
            'Managed the institutional website with 99% uptime and improved response time by 25%.',
            'Generated SQL-based academic reports for administrative departments.',
            'Conducted user training sessions that reduced recurring support requests by 30%.',
            'Implemented preventive maintenance practices that reduced recurring IT incidents by 35%.',
        ],
        stack: [
            'Windows Server',
            'Windows 10/11',
            'LAN/WAN',
            'TCP/IP · DNS · DHCP',
            'SQL Reporting',
            'Backup & Patching',
        ],
    },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        category: 'System Administration',
        code: 'SYS.ADMIN',
        accent: '#00f0ff',
        items: [
            'User Account Management',
            'Group Policy',
            'System Backup & Recovery',
            'Software Deployment',
        ],
    },
    {
        category: 'Operating Systems',
        code: 'OS.KERNEL',
        accent: '#38bdf8',
        items: ['Windows 10/11', 'Windows Server', 'Ubuntu Linux'],
    },
    {
        category: 'Networking',
        code: 'NET.CORE',
        accent: '#8b5cf6',
        items: [
            'TCP/IP',
            'DNS',
            'DHCP',
            'LAN/WAN',
            'Router Configuration',
            'Switch Configuration',
            'VPN',
            'Firewall Basics',
        ],
    },
    {
        category: 'Hardware',
        code: 'HW.OPS',
        accent: '#10b981',
        items: [
            'Desktop Troubleshooting',
            'Printer Support',
            'Laptop Repair',
            'BIOS Configuration',
            'CCTV Support',
        ],
    },
    {
        category: 'Web',
        code: 'WEB.DEV',
        accent: '#06b6d4',
        items: ['Django', 'HTML', 'CSS', 'Bootstrap'],
    },
    {
        category: 'Database',
        code: 'DATA.SQL',
        accent: '#c084fc',
        items: ['MySQL', 'PostgreSQL', 'SQL'],
    },
    {
        category: 'Tools',
        code: 'TOOL.KIT',
        accent: '#f59e0b',
        items: [
            'Git',
            'GitHub',
            'VS Code',
            'XAMPP',
            'Microsoft Office',
            'AnyDesk',
            'TeamViewer',
        ],
    },
];

export const CORE_SERVICES: ServiceItem[] = [
    {
        id: 'sys-admin',
        code: 'SVC // 01',
        title: 'Systems & IT Administration',
        description:
            'Windows 10/11 & Windows Server administration, Group Policy, 530+ user account lifecycle, scheduled backups, antivirus & patching.',
        metrics: '99% Infra Reliability',
    },
    {
        id: 'networking',
        code: 'SVC // 02',
        title: 'Networking & Security',
        description:
            'Campus LAN/WAN architecture, router & switch configuration, TCP/IP, DNS, DHCP, VPN connectivity, and firewall baseline protection.',
        metrics: 'Multi-Dept LAN/WAN',
    },
    {
        id: 'hardware-support',
        code: 'SVC // 03',
        title: 'Hardware & Technical Support',
        description:
            'Preventive maintenance across desktops, laptops, printers, BIOS configuration, and CCTV systems with rapid ticket resolution.',
        metrics: '-35% Incident Rate',
    },
    {
        id: 'web-sql',
        code: 'SVC // 04',
        title: 'Web & Database Management',
        description:
            'Institutional website operations, Django platforms, MySQL/PostgreSQL administration, and automated SQL reporting for departments.',
        metrics: '+25% Faster Response',
    },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
    {
        num: '01',
        id: 'royal-college-cms',
        title: 'Royal College of Engineering – College Management System',
        subtitle: 'Django Academic Platform & RBAC',
        description:
            'Developed a Django-based academic management platform with student records, attendance workflows, role-based access and PostgreSQL integration.',
        architecture: [
            'Role-based access control separating Admin, Faculty and Student portals',
            'Structured student records and automated attendance tracking workflows',
            'PostgreSQL relational schema designed for academic integrity and reporting',
            'Clean Django backend views and administrative management tools',
        ],
        stack: ['Django', 'PostgreSQL', 'Python', 'RBAC'],
        accent: '#8b5cf6',
        visualType: 'college',
    },
    {
        num: '02',
        id: 'identifeye',
        title: 'IdentifEye – AI-Powered Face Recognition Attendance System',
        subtitle: '95% Accuracy Computer Vision Pipeline',
        description:
            'Built an automated attendance application using Python, OpenCV, Dlib and MySQL, achieving 95% facial recognition accuracy.',
        architecture: [
            'Real-time camera capture & face landmark extraction via OpenCV and Dlib',
            '95% facial recognition accuracy under campus lighting conditions',
            'Automated timestamped attendance logging stored in MySQL',
            'Eliminates manual roll calls and proxy attendance',
        ],
        stack: ['Python', 'OpenCV', 'Dlib', 'MySQL'],
        accent: '#00f0ff',
        visualType: 'attendance',
    },
    {
        num: '03',
        id: 'realtime-expense-tracker',
        title: 'Real-Time Expense Tracker – IT Company',
        subtitle: 'Cross-Platform Windows & Android',
        description:
            'Developed a cross-platform expense management application for Windows and Android, supporting expense tracking, financial records and reporting.',
        architecture: [
            'Unified tracking experience across Windows desktop and Android mobile',
            'Categorised daily expense logs and structured financial records',
            'Automated summary reports for clear budget visibility',
            'Built for fast data entry and real-time balance updates',
        ],
        stack: ['Windows', 'Android', 'SQL', 'Reporting'],
        accent: '#10b981',
        visualType: 'finance',
    },
    {
        num: '04',
        id: 'college-admission',
        title: 'College Admission Management System',
        subtitle: 'Applicant Records & Admissions Workflow',
        description:
            'Developed an admission management platform to streamline student applications, applicant records and administrative workflows.',
        architecture: [
            'Centralised student application intake and document status tracking',
            'Verified applicant records searchable by department and intake cycle',
            'Streamlined approval stages reducing administrative paperwork',
            'SQL-backed exportable admission lists for college staff',
        ],
        stack: ['Django', 'SQL', 'HTML', 'Bootstrap'],
        accent: '#38bdf8',
        visualType: 'academic',
    },
    {
        num: '05',
        id: 'furniture-website',
        title: 'Furniture Company Website',
        subtitle: 'Responsive Product Showcase & Enquiries',
        description:
            'Designed and developed a responsive business website showcasing furniture products, company information and customer enquiries.',
        architecture: [
            'Responsive multi-device layout built with HTML, CSS and Bootstrap',
            'Clean product catalogue highlighting craftsmanship and categories',
            'Integrated customer enquiry flow and company profile pages',
            'Optimised asset loading and mobile-friendly navigation',
        ],
        stack: ['HTML', 'CSS', 'Bootstrap', 'Responsive UI'],
        accent: '#f59e0b',
        visualType: 'furniture',
    },
    {
        num: '06',
        id: 'portfolio-websites',
        title: 'Portfolio Websites',
        subtitle: 'Interactive 3D & Animated Web Experiences',
        description:
            'Designed and developed modern, responsive portfolio websites with interactive interfaces, animations and project showcases.',
        architecture: [
            'Interactive 3D WebGL workstation & smooth scroll-choreographed sections',
            'High-contrast futuristic UI paired with GSAP, Framer Motion and Lenis',
            'Responsive project inspection modals and direct resume delivery',
            'Performance-tuned asset delivery across desktop and mobile viewports',
        ],
        stack: ['React', 'Three.js', 'GSAP', 'Lenis'],
        accent: '#00f0ff',
        visualType: 'portfolio',
    },
];

export const CONTACT_INFO = {
    email: 'akshaymelayil@gmail.com',
    phone: '+91 9947791583',
    github: 'https://github.com/akshaymelayil',
    githubLabel: 'github.com/akshaymelayil',
    linkedin: 'https://www.linkedin.com/in/akshay-m-452297211/',
    linkedinLabel: 'akshay-melayil-linkedin',
    location: 'Malappuram, Kerala, India',
    availability: 'Open to Opportunities',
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
