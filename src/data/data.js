import {
  BrainCircuit, ChartColumn, Cloud, ShieldCheck, TrendingUp, Smartphone,
  Target, Palette, Sparkles, Cpu, Crown, CodeXml,
  Trophy, Briefcase, Handshake, Clock, FlaskConical, ScrollText, Mic,
  Search, FilePen, GraduationCap, Laptop, Rocket, Zap, Sliders, CheckCircle2,
  Building2, Users, Award, LineChart, Layers, Server, Globe, CheckSquare
} from 'lucide-react'

// Official Company Snapshot Metrics
export const companySnapshot = {
  yearsExpertise: '15+',
  learnersTrained: '200K+',
  corporateClients: '800+',
  expertInstructors: '500+',
  hq: 'Bangalore, India — serving corporate clients worldwide.',
}

// Official Contact & Leadership Info
export const contactDetails = {
  leadName: 'Mitu Arora',
  leadTitle: 'Head – Enterprise Business',
  email: 'info@elevaiteacademy.in',
  phone: '+91 734 906 6514',
  website: 'www.elevaiteacademy.in',
  linkedin: 'https://www.linkedin.com/company/elevaite-academy',
  headquarters: 'Bangalore, India',
}

// Official Key Impact Metrics
export const impactOutcomes = [
  { value: '90%', title: 'Course Completion Rate', desc: 'Across all enterprise cohorts' },
  { value: '50%', title: 'Faster Project Readiness', desc: 'Accelerated employee ramp-up' },
  { value: '40%', title: 'Productivity Boost', desc: 'Measured post-training output' },
  { value: '$1M', title: 'Cost Savings', desc: 'Achieved through internal upskilling' },
  { value: '60%', title: 'Promotions', desc: 'Participants received project promotions post-training' },
]

// Official Client Success Stories
export const caseStudies = [
  {
    client: 'Global Tech & Hardware Leader',
    category: 'Emerging Tech Training',
    challenge: 'Needed to align employee competencies with emerging-technology projects on a tight custom timeline.',
    solution: 'Built a hybrid pre-assessed curriculum with preparatory workshops before intensive bootcamp training.',
  },
  {
    client: 'Dell Technologies',
    category: 'Executive Training on Niche Data Tools',
    challenge: 'Senior leadership needed specialized training on niche data architecture tools in production.',
    solution: 'Headhunted a domain expert running his own data company and built custom hands-on cloud labs.',
  },
  {
    client: 'S&P Global',
    category: 'Multi-Tech Training Within 7 Days',
    challenge: 'Needed to launch comprehensive training across multiple niche technologies within just 7 days.',
    solution: 'Rapidly coordinated a multi-technology trainer network with client-led interviews.',
  },
]

// Official Enterprise Differentiators
export const enterpriseDifferentiators = [
  { title: 'AI-Powered Learning', desc: 'Adaptive paths and AI tools embedded across the learning experience', Icon: Sparkles },
  { title: 'Customized Curriculum', desc: 'Flexible delivery tailored to each organization\'s stack and business goals', Icon: Sliders },
  { title: 'Governance Dashboard', desc: 'Transparent reporting cadence for leadership visibility and tracking', Icon: LineChart },
  { title: 'Enterprise-Grade LMS', desc: 'Secure, scalable platform built for learning at high enterprise volume', Icon: Server },
  { title: 'Cloud Labs Access', desc: '24x7 hands-on cloud environments for real-world practice', Icon: Cloud },
  { title: '24x7 Learning Support', desc: 'Dedicated support team and account manager for every corporate client', Icon: ShieldCheck },
  { title: 'Global SME Network', desc: '500+ vetted industry experts across every major technology domain', Icon: Globe },
  { title: 'Blended Cohort Models', desc: 'Live, self-paced and hybrid formats combined for maximum retention', Icon: Users },
]

// Official L&D Challenges We Solve
export const ldChallenges = [
  { number: '01', title: 'Lack of prior skilling experience', desc: 'Leads to uncertainty in program execution' },
  { number: '02', title: 'Low learner engagement & completion', desc: 'Weak completion rates impact program effectiveness' },
  { number: '03', title: 'Unclear program structure', desc: 'Results in poor alignment with business goals' },
  { number: '04', title: 'Limited internal bandwidth', desc: 'Not enough internal expertise to drive and monitor initiatives' },
  { number: '05', title: 'Difficulty measuring ROI', desc: 'Hard to justify skilling investments to leadership' },
  { number: '06', title: 'Scarce niche instructors', desc: 'Difficulty finding vetted experts for emerging technologies' },
]

// Official 8-Step Delivery Workflow
export const deliveryWorkflow = [
  { step: '01', title: 'Requirement Gathering', desc: 'Understand goals & scope with corporate stakeholders', Icon: Search },
  { step: '02', title: 'Learning Track Design', desc: 'Map custom curriculum to business objectives', Icon: Sliders },
  { step: '03', title: 'Track Approval', desc: 'Sign-off on program structure before kickoff', Icon: CheckSquare },
  { step: '04', title: 'Client Review', desc: 'Client reviews shortlisted instructor profiles', Icon: Users },
  { step: '05', title: 'Internal Review', desc: 'Internal quality check on trainer fit & lab readiness', Icon: ShieldCheck },
  { step: '06', title: 'Schedule Finalization', desc: 'Lock cohort dates and training calendar', Icon: Clock },
  { step: '07', title: 'Training Delivery', desc: 'Live delivery across chosen online or classroom format', Icon: GraduationCap },
  { step: '08', title: 'Monitoring & Reports', desc: 'Track learner progress with governance reports', Icon: LineChart },
]

// Official 6-Stage Learning Journey
export const learningJourney = [
  { stage: '1', title: 'Orientation & Pre-Test', desc: 'Objective setting followed by a baseline pre-test' },
  { stage: '2', title: 'Instructor-Led Sessions', desc: 'Expert sessions with mid-course assessments and regular feedback' },
  { stage: '3', title: 'Case Studies & Q&A', desc: 'Real-world problem case studies with weekly Q&A sessions' },
  { stage: '4', title: 'Post-Test', desc: 'Assessing training effectiveness against learning goals' },
  { stage: '5', title: 'Certification & Governance Report', desc: 'A 2-hour refresher session after the governance report is shared' },
  { stage: '6', title: 'Digital Material', desc: 'Ongoing access to course material for self-paced learning' },
]

// Official Emerging Technology Domains
export const emergingTechDomains = [
  { title: 'Generative AI & LLMs', desc: 'Prompt engineering, RAG & agentic workflows using Claude, GPT & Gemini' },
  { title: 'Machine Learning & Data Science', desc: 'Predictive modeling, MLOps, data engineering' },
  { title: 'Cloud-Native & DevOps', desc: 'AWS, Azure, GCP, Kubernetes, SRE' },
  { title: 'Cybersecurity & Zero Trust', desc: 'Cloud security, compliance, threat defense' },
  { title: 'IoT & Edge Computing', desc: 'Connected devices, edge inference, industrial IoT' },
  { title: 'Low-Code / No-Code', desc: 'Rapid app development for citizen developers' },
  { title: 'Blockchain & Web3', desc: 'Distributed ledgers, smart contracts' },
  { title: 'Quantum Computing Fundamentals', desc: 'Foundational readiness for next-generation computing' },
]

// Courses List
export const courses = [
  {
    id: 1,
    title: 'Artificial Intelligence & Machine Learning',
    category: 'AI & ML',
    duration: '6 Months',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    skills: ['Python', 'TensorFlow', 'Neural Networks', 'NLP', 'Computer Vision'],
    color: 'from-blue-600 to-cyan-500',
    badge: 'Most Popular',
  },
  {
    id: 2,
    title: 'Data Science & Advanced Analytics',
    category: 'Data Science',
    duration: '5 Months',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    skills: ['Python', 'SQL', 'Power BI', 'Statistics', 'Tableau'],
    color: 'from-purple-600 to-blue-500',
    badge: 'Trending',
  },
  {
    id: 3,
    title: 'Cloud Architecture (AWS & Azure)',
    category: 'Cloud',
    duration: '4 Months',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
    skills: ['AWS', 'Azure', 'DevOps', 'Docker', 'Kubernetes'],
    color: 'from-cyan-500 to-teal-500',
    badge: 'High Demand',
  },
  {
    id: 4,
    title: 'Generative AI & Enterprise LLMs',
    category: 'Generative AI',
    duration: '3 Months',
    level: 'Beginner',
    image: '/blog_genai.jpg',
    skills: ['ChatGPT', 'LangChain', 'RAG', 'Fine-tuning', 'LLMs'],
    color: 'from-orange-500 to-pink-500',
    badge: 'New',
  },
  {
    id: 5,
    title: 'Cyber Security & Enterprise Defense',
    category: 'Cyber Security',
    duration: '5 Months',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
    skills: ['Penetration Testing', 'SIEM', 'SOC', 'Kali Linux', 'CISSP'],
    color: 'from-red-500 to-orange-500',
    badge: '',
  },
  {
    id: 6,
    title: 'Business Analytics & Executive Strategy',
    category: 'Business Analytics',
    duration: '4 Months',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    skills: ['Excel', 'Power BI', 'SQL', 'Strategy', 'Forecasting'],
    color: 'from-green-500 to-cyan-500',
    badge: '',
  },
]

export const categories = [
  { name: 'Artificial Intelligence', Icon: BrainCircuit, accent: 'blue',   count: 12 },
  { name: 'Data Science',            Icon: ChartColumn,  accent: 'indigo', count: 8 },
  { name: 'Cloud Computing',         Icon: Cloud,        accent: 'cyan',   count: 10 },
  { name: 'Cyber Security',          Icon: ShieldCheck,  accent: 'teal',   count: 7 },
  { name: 'Generative AI',           Icon: Sparkles,     accent: 'cyan',   count: 9 },
  { name: 'Machine Learning',        Icon: Cpu,          accent: 'blue',   count: 11 },
]

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Senior Data Scientist at Enterprise Client',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    text: 'ElevAIte Academy helped our engineering teams transition legacy skill sets into emerging AI technologies seamlessly. The customized curriculum and 24x7 cloud labs were directly applicable to our enterprise projects!',
    rating: 5,
    course: 'AI & Machine Learning',
    active: true,
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Principal Cloud Architect at Fortune 500 Enterprise',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    text: 'The Cloud Architecture program exceeded our expectations. The flexible delivery model and expert mentors allowed our team to master multi-cloud engineering without missing project milestones.',
    rating: 5,
    course: 'Cloud Architecture',
    active: true,
  },
  {
    id: 3,
    name: 'Ananya Patel',
    role: 'Lead Business Analyst at Global Consulting Partner',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    text: '1-on-1 mentorship with industry practitioners made all the difference. We saw a 40% boost in team productivity post-training.',
    rating: 5,
    course: 'Business Analytics',
    active: true,
  },
  {
    id: 4,
    name: 'Karthik Nair',
    role: 'Senior ML Engineer at Tech Enterprise',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    text: 'Best upskilling investment for enterprise engineering teams. The Generative AI curriculum covers modern LLMs, RAG, and agentic workflows with production code repositories.',
    rating: 5,
    course: 'Generative AI',
    active: true,
  },
]

export const blogs = [
  {
    id: 1,
    slug: 'ai-ml-engineering-skills-roadmap-2025',
    title: 'Top AI & Machine Learning Engineering Skills to Master in 2025',
    category: 'Artificial Intelligence',
    author: 'ElevAIte Research',
    image: '/blog_ai_skills.jpg',
    date: 'Jan 15, 2025',
    excerpt: 'Discover the most in-demand AI skills that top technology enterprises demand and how to master them effectively.',
    content: `<h2>01. Industry Landscape & Production Paradigms</h2>
<p>As Artificial Intelligence and Machine Learning continue to reshape global corporate infrastructure, engineering leads and technical architects must evolve beyond theoretical models toward production-grade reliability. Organizations in finance, healthcare, and enterprise tech are actively restructuring their talent pools to prioritize practical execution over experimental prototypes.</p>

<h2>02. Core Technical Pillars & Implementation Roadmap</h2>
<div style="display: flex; flex-direction: column; gap: 12px; margin: 16px 0;">
  <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px;">
    <strong style="color: #0f172a; font-size: 15px;">High-Performance Vector Pipelines</strong>
    <p style="margin-top: 4px; color: #475569; font-size: 14px;">Optimizing dense vector embedding indexing, hybrid BM25 + dense search, and custom re-ranking models for sub-100ms response times.</p>
  </div>
  <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px;">
    <strong style="color: #0f172a; font-size: 15px;">Autonomous Multi-Agent Systems</strong>
    <p style="margin-top: 4px; color: #475569; font-size: 14px;">Building resilient, self-correcting agentic workflows with explicit human-in-the-loop guardrails and token governance.</p>
  </div>
  <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px;">
    <strong style="color: #0f172a; font-size: 15px;">Zero-Trust Cloud Integration</strong>
    <p style="margin-top: 4px; color: #475569; font-size: 14px;">Deploying LLMs and MLOps pipelines inside private VPCs with strict encryption at rest and enterprise governance controls.</p>
  </div>
</div>

<h2>03. Strategic Conclusion & Upskilling Guidance</h2>
<p>To sustain engineering velocity in 2025 and 2026, enterprise L&D teams must partner with specialized training organizations that combine live SME mentorship with hands-on 24/7 cloud labs.</p>`,
    featured: true,
  },
  {
    id: 2,
    slug: 'generative-ai-reshaping-enterprise-workforce',
    title: 'How Generative AI is Reshaping Enterprise Workforces',
    category: 'Generative AI',
    author: 'ElevAIte Research',
    image: '/blog_genai.jpg',
    date: 'Jan 10, 2025',
    excerpt: 'An in-depth analysis of how GenAI tools are creating high-value engineering roles while transforming technical workflows.',
    content: `<h2>01. The Generative Paradigm Shift</h2>
<p>Generative AI has rapidly shifted from a novelty to a foundational infrastructure component across modern global enterprises. From automated code synthesis to synthetic data generation and autonomous reasoning agents, engineering workflows are undergoing their most dramatic evolution in decades.</p>

<h2>02. Key Impact Areas for Engineering Teams</h2>
<ul style="list-style-type: disc; padding-left: 24px; margin: 16px 0; color: #334155;">
  <li style="margin-bottom: 8px;"><strong>Accelerated Prototyping:</strong> Reducing proof-of-concept cycles from weeks to hours using foundational LLM APIs.</li>
  <li style="margin-bottom: 8px;"><strong>Enterprise RAG Architecture:</strong> Connecting internal knowledge graphs to secure generative assistants.</li>
  <li style="margin-bottom: 8px;"><strong>Automated Governance & Compliance:</strong> Auditing AI outputs automatically against internal enterprise security frameworks.</li>
</ul>

<h2>03. Workforce Adaptation Strategy</h2>
<p>Organizations must prioritize continuous hands-on upskilling to ensure software engineers, data analysts, and solution architects can confidently evaluate, deploy, and monitor enterprise Generative AI systems.</p>`,
    featured: false,
  },
  {
    id: 3,
    slug: 'cloud-native-architecture-lead-architect-guide',
    title: 'Cloud-Native Architecture: From Beginner to Lead Architect',
    category: 'Cloud Computing',
    author: 'ElevAIte Research',
    image: '/blog_cloud.jpg',
    date: 'Jan 5, 2025',
    excerpt: 'A complete roadmap for building a multi-cloud enterprise capability with AWS, Azure & GCP.',
    content: `<h2>01. Fundamentals of Modern Cloud-Native Design</h2>
<p>Building resilient, scalable cloud systems requires a solid understanding of microservices, containerization, and infrastructure-as-code. Leading technology organizations rely on automated CI/CD and immutable infrastructure to maintain high availability.</p>

<h2>02. Core Architectural Pillars</h2>
<div style="padding: 16px; background: #f8fafc; border-left: 4px solid #0284c7; margin: 16px 0; border-radius: 8px;">
  <strong style="color: #0369a1; font-size: 15px;">Key Principles for Cloud Architects:</strong>
  <p style="margin-top: 6px; color: #334155;">1. Decoupled Services & Event-Driven Architecture<br />2. Zero-Trust Security at Container Boundaries<br />3. Automated Observability, Tracing & Cost Optimization</p>
</div>

<h2>03. Career Progression Roadmap</h2>
<p>Transitioning into a Lead Architect role requires mastering technical execution alongside strategic multi-cloud vendor selection and team mentorship.</p>`,
    featured: false,
  },
]

export const faqs = [
  {
    q: 'What makes ElevAIte Academy ideal for corporate training?',
    a: 'ElevAIte Academy brings 15+ years of corporate training expertise, 200K+ learners trained, and a network of 500+ expert SMEs. We deliver AI-powered, customized curricula with 24x7 cloud labs and executive governance dashboards for complete ROI visibility.',
  },
  {
    q: 'What enterprise delivery models do you support?',
    a: 'We offer Online Virtual Training, On-Premise Classroom Training, 1-on-1 Executive Coaching, Flexi Self-Paced Learning, and Custom Blended Cohort Models tailored to your tech stack.',
  },
  {
    q: 'How do you measure training effectiveness and ROI?',
    a: 'We provide governance reporting dashboards tracking learner pre/post assessment scores, attendance, lab completions, and project readiness metrics. Our enterprise programs deliver 90% completion rates and 50% faster project readiness.',
  },
  {
    q: 'Can the curriculum be customized for our tech stack?',
    a: 'Yes! Our SME network designs custom learning tracks aligned specifically with your organization\'s internal tools, cloud environments, and business objectives.',
  },
  {
    q: 'Where is ElevAIte Academy headquartered?',
    a: 'ElevAIte Academy is headquartered in Bangalore, India, and serves corporate clients and enterprise teams worldwide.',
  },
  {
    q: 'How can we contact ElevAIte Academy for enterprise upskilling?',
    a: 'You can reach out directly to Mitu Arora (Head – Enterprise Business) via email at mituarora@elevaiteacademy.in or phone at +91 77430 95316.',
  },
]

// Official Corporate Client List from Deck
export const partners = [
  { name: 'HCL', logo: 'https://www.vectorlogo.zone/logos/hcl/hcl-ar21.svg', color: '#00569B' },
  { name: 'Tech Mahindra', logo: 'https://www.vectorlogo.zone/logos/techmahindra/techmahindra-ar21.svg', color: '#E31B23' },
  { name: 'Wipro', logo: 'https://www.vectorlogo.zone/logos/wipro/wipro-ar21.svg', color: '#003366' },
  { name: 'Red Hat', logo: 'https://www.vectorlogo.zone/logos/redhat/redhat-ar21.svg', color: '#EE0000' },
  { name: 'J.P. Morgan', logo: 'https://www.vectorlogo.zone/logos/jpmorgan/jpmorgan-ar21.svg', color: '#111111' },
  { name: 'HSBC', logo: 'https://www.vectorlogo.zone/logos/hsbc/hsbc-ar21.svg', color: '#DB0011' },
  { name: 'Nasdaq', logo: 'https://www.vectorlogo.zone/logos/nasdaq/nasdaq-ar21.svg', color: '#0090D6' },
  { name: 'Tata Motors', logo: 'https://www.vectorlogo.zone/logos/tata/tata-ar21.svg', color: '#004B87' },
  { name: 'Sony', logo: 'https://www.vectorlogo.zone/logos/sony/sony-ar21.svg', color: '#000000' },
  { name: 'Cisco', logo: 'https://www.vectorlogo.zone/logos/cisco/cisco-ar21.svg', color: '#049FD9' },
  { name: 'Toyota', logo: 'https://www.vectorlogo.zone/logos/toyota/toyota-ar21.svg', color: '#EB0A1E' },
  { name: 'Honda', logo: 'https://www.vectorlogo.zone/logos/honda/honda-ar21.svg', color: '#E40521' },
  { name: 'Ford', logo: 'https://www.vectorlogo.zone/logos/ford/ford-ar21.svg', color: '#003478' },
  { name: 'Deloitte', logo: 'https://www.vectorlogo.zone/logos/deloitte/deloitte-ar21.svg', color: '#86BC25' },
  { name: 'Genpact', logo: 'https://www.vectorlogo.zone/logos/genpact/genpact-ar21.svg', color: '#000000' },
  { name: 'Gartner', logo: 'https://www.vectorlogo.zone/logos/gartner/gartner-ar21.svg', color: '#002B49' },
]

// Executive Webinars & Live Technical Sessions
export const webinars = [
  {
    id: 'webinar-1',
    title: 'Architecting Enterprise RAG & LLM Agents at Scale',
    category: 'Generative AI',
    duration: '60 mins',
    speaker: 'Mitu Arora & Senior AI Architects',
    date: 'Upcoming • Next Thursday, 4:00 PM IST',
    status: 'Live Registration',
    image: '/blog_genai.jpg',
    summary: 'A deep-dive masterclass into production RAG pipelines, vector database optimization, and multi-agent orchestration for corporate IT infrastructure.',
    topics: ['Retrieval-Augmented Generation (RAG)', 'Vector DB Benchmarks', 'LangChain & LlamaIndex Architecture', 'Enterprise Security & SLA Compliance'],
  },
  {
    id: 'webinar-2',
    title: 'Building Multi-Cloud Kubernetes & Zero-Trust DevOps',
    category: 'Cloud Computing',
    duration: '45 mins',
    speaker: 'Principal DevOps SME',
    date: 'On-Demand Recording',
    status: 'On-Demand',
    image: '/blog_cloud.jpg',
    summary: 'Learn how Fortune 500 engineering teams build resilient multi-cloud container management platforms across AWS, Azure, and GCP.',
    topics: ['Kubernetes Federation', 'Zero Trust Network Architecture', 'GitOps & ArgoCD Pipelines', 'Cost Governance & FinOps'],
  },
  {
    id: 'webinar-3',
    title: 'Enterprise AI Upskilling: Measuring ROI & Talent Velocity',
    category: 'Artificial Intelligence',
    duration: '50 mins',
    speaker: 'Head of Enterprise L&D Solutions',
    date: 'On-Demand Recording',
    status: 'On-Demand',
    image: '/blog_ai_skills.jpg',
    summary: 'Discover how L&D leaders achieve 90% completion rates and 50% faster project readiness through pre-assessed blended cohorts.',
    topics: ['L&D Governance Dashboards', 'Pre/Post Skilling Assessments', 'Hands-on Cloud Labs Strategy', 'Scaling AI Literacy Across 5,000+ Engineers'],
  },
]

