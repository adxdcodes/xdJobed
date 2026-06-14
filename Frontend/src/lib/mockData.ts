export interface Job {
  id: string
  title: string
  company: string
  logo: string
  location: string
  type: 'Full-time' | 'Internship' | 'Part-time' | 'Remote'
  salary: string
  posted: string
  deadline: string
  tags: string[]
  description: string
  requirements: string[]
  responsibilities: string[]
  source: string
  sourceUrl: string
  matchScore?: number
  isNew?: boolean
  isHot?: boolean
}

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Software Engineer (New Grad)',
    company: 'Google',
    logo: 'G',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹25–35 LPA',
    posted: '2 days ago',
    deadline: 'Jun 20, 2026',
    tags: ['React', 'Python', 'Data Structures', 'System Design'],
    description: 'Join our engineering team to build products used by billions. We are looking for passionate new grads who love to solve complex problems at scale.',
    requirements: ['B.E./B.Tech in CS or related field', 'Strong DSA fundamentals', 'Experience with at least one OOP language', 'Problem-solving mindset'],
    responsibilities: ['Design and implement scalable systems', 'Write clean, maintainable code', 'Collaborate with cross-functional teams', 'Participate in code reviews'],
    source: 'Google Careers',
    sourceUrl: 'https://careers.google.com',
    matchScore: 92,
    isNew: true,
    isHot: true,
  },
  {
    id: '2',
    title: 'Frontend Developer Intern',
    company: 'Razorpay',
    logo: 'R',
    location: 'Remote',
    type: 'Internship',
    salary: '₹50,000/month',
    posted: '1 day ago',
    deadline: 'Jun 18, 2026',
    tags: ['React', 'TypeScript', 'CSS', 'JavaScript'],
    description: 'Work on Razorpay\'s payment dashboard used by 8M+ businesses. Build reusable components and improve UX for our merchant-facing products.',
    requirements: ['2nd/3rd year B.Tech student', 'Good understanding of React', 'Knowledge of HTML/CSS/JS', 'Attention to UI details'],
    responsibilities: ['Build React components from Figma designs', 'Fix UI bugs and improve performance', 'Write unit tests', 'Ship features independently'],
    source: 'LinkedIn',
    sourceUrl: 'https://linkedin.com',
    matchScore: 88,
    isNew: true,
    isHot: false,
  },
  {
    id: '3',
    title: 'Backend Engineer',
    company: 'Zepto',
    logo: 'Z',
    location: 'Mumbai, India',
    type: 'Full-time',
    salary: '₹15–22 LPA',
    posted: '3 days ago',
    deadline: 'Jun 25, 2026',
    tags: ['Java', 'Spring Boot', 'MySQL', 'Microservices'],
    description: 'Build the backend infrastructure powering India\'s fastest grocery delivery. Work on high-throughput systems processing millions of orders daily.',
    requirements: ['B.Tech CS/IT or equivalent', 'Java/Spring Boot experience', 'Understanding of REST APIs', 'Database design basics'],
    responsibilities: ['Develop microservices for order management', 'Optimize database queries', 'Implement caching strategies', 'Write technical documentation'],
    source: 'Company Portal',
    sourceUrl: 'https://zepto.com/careers',
    matchScore: 75,
    isNew: false,
    isHot: true,
  },
  {
    id: '4',
    title: 'Data Science Intern',
    company: 'PhonePe',
    logo: 'P',
    location: 'Pune, India',
    type: 'Internship',
    salary: '₹40,000/month',
    posted: '5 days ago',
    deadline: 'Jun 30, 2026',
    tags: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
    description: 'Work with our data science team to build ML models that power fraud detection and personalized recommendations for 500M+ users.',
    requirements: ['3rd/4th year B.Tech or M.Tech student', 'Python proficiency', 'ML fundamentals', 'SQL basics'],
    responsibilities: ['Build and evaluate ML models', 'Perform EDA on large datasets', 'Collaborate with product teams', 'Present insights to stakeholders'],
    source: 'Internshala',
    sourceUrl: 'https://internshala.com',
    matchScore: 81,
    isNew: false,
    isHot: false,
  },
  {
    id: '5',
    title: 'Full Stack Developer',
    company: 'Flipkart',
    logo: 'F',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹18–28 LPA',
    posted: '1 week ago',
    deadline: 'Jul 5, 2026',
    tags: ['Node.js', 'React', 'MongoDB', 'AWS'],
    description: 'Join Flipkart\'s platform team to build scalable e-commerce infrastructure serving 400M+ customers. Work end-to-end on features from design to deployment.',
    requirements: ['0–2 years experience or fresh grad', 'Full stack web development skills', 'Node.js and React experience', 'Cloud experience preferred'],
    responsibilities: ['Build full-stack features', 'Optimize frontend performance', 'Design REST APIs', 'Participate in sprint planning'],
    source: 'LinkedIn',
    sourceUrl: 'https://linkedin.com',
    matchScore: 79,
    isNew: false,
    isHot: false,
  },
  {
    id: '6',
    title: 'SDE-1 (Product)',
    company: 'Amazon',
    logo: 'A',
    location: 'Hyderabad, India',
    type: 'Full-time',
    salary: '₹30–42 LPA',
    posted: '4 days ago',
    deadline: 'Jun 22, 2026',
    tags: ['Java', 'AWS', 'System Design', 'OOP'],
    description: 'Build next-generation shopping experiences for Amazon\'s 300M+ customers. Work on high-impact problems with huge scale and visibility.',
    requirements: ['B.Tech/M.Tech from top institute', 'Strong OOP and DSA', 'Experience with distributed systems', 'Leadership principles alignment'],
    responsibilities: ['Design and own large-scale systems', 'Mentor junior engineers', 'Drive technical roadmap', 'Participate in on-call rotation'],
    source: 'Amazon Jobs',
    sourceUrl: 'https://amazon.jobs',
    matchScore: 85,
    isNew: true,
    isHot: true,
  },
]

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time', 'Remote']
export const LOCATIONS = ['Bangalore', 'Mumbai', 'Hyderabad', 'Pune', 'Remote', 'Delhi']
export const SKILLS_LIST = ['React', 'Python', 'Java', 'Node.js', 'TypeScript', 'SQL', 'Machine Learning', 'AWS', 'Spring Boot', 'MongoDB']
