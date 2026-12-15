export const profile = {
  name: 'Deepesh R',
  title: 'Cybersecurity Enthusiast | Aspiring SOC Analyst | Blue Team Security',
  shortTitle: 'Aspiring SOC Analyst & Blue Team Security',
  tagline: 'Building practical skills in security monitoring, threat detection, and incident response.',
  avatar: './profile.jpg',
  education: {
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    college: 'DMI College of Engineering, Chennai, India',
  },
  github: 'https://github.com/coderdeepu',
  linkedin: 'https://linkedin.com/in/deepesh-r-05b355363/',
  email: '', // add your email
  location: 'Chennai, India',
  about: [
    "I'm Deepesh R, a cybersecurity enthusiast pursuing a B.E. in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at DMI College of Engineering, Chennai. My focus is on understanding how systems are attacked, monitored, and defended in real-world environments.",
    "My primary interests lie in Security Operations Center (SOC) workflows and Blue Team security — including network security, threat detection, incident response, vulnerability assessment, and security monitoring. I enjoy working close to the wire: analyzing traffic, investigating alerts, and learning how defenders detect and respond to threats.",
    "Through hands-on internships and self-driven practice, I've gained practical exposure to cybersecurity tools, Linux environments, network analysis, and security monitoring platforms. I approach security with a learner's mindset — building skills through labs, projects, and real tool experience — and I'm actively working toward a career as a SOC Analyst and Blue Team security professional.",
  ],
  interests: [
    'Security Operations Center (SOC)',
    'Blue Team Security',
    'Network Security',
    'Threat Detection',
    'Incident Response',
    'Vulnerability Assessment',
    'Security Monitoring',
  ],
  skillGroups: [
    {
      name: 'Programming',
      icon: 'code',
      skills: ['Python'],
    },
    {
      name: 'Operating Systems',
      icon: 'terminal',
      skills: ['Kali Linux', 'Ubuntu', 'Linux Mint'],
    },
    {
      name: 'Networking',
      icon: 'network',
      skills: ['TCP/IP', 'Networking Fundamentals', 'Network Security', 'OSI Model'],
    },
    {
      name: 'Security Tools',
      icon: 'shield',
      skills: ['Nmap', 'Wireshark', 'Wazuh', 'Burp Suite', 'ProxyChains'],
    },
    {
      name: 'Development',
      icon: 'server',
      skills: ['Django', 'Flask', 'REST APIs', 'Git and GitHub'],
    },
    {
      name: 'Other',
      icon: 'cpu',
      skills: ['Cloud Computing Fundamentals', 'AI-assisted Security Analysis'],
    },
  ],
  internships: [
    {
      company: 'TechByHeart',
      role: 'Cybersecurity Intern',
      type: 'Offline Internship',
      duration: '8 July 2026 – 8 August 2026',
      highlights: [
        'Network scanning using Nmap.',
        'Network traffic analysis using Wireshark.',
        'Security monitoring using Wazuh.',
        'ProxyChains and OSINT.',
        'Vulnerability assessment and security testing.',
        'OWASP Juice Shop security testing.',
        'Linux security tools and environments.',
      ],
    },
    {
      company: 'Prodigy InfoTech',
      role: 'Virtual Cybersecurity Internship',
      type: 'Virtual Internship',
      duration: null,
      highlights: [],
    },
    {
      company: 'StaxTech',
      role: 'Virtual Cybersecurity Internship',
      type: 'Virtual Internship',
      duration: null,
      highlights: [],
    },
  ],
  certifications: [
    {
      name: 'Fortinet NSE 1 – Cybersecurity and Cloud Fundamentals',
      issuer: 'Fortinet',
      status: 'Completed',
      verifyUrl: '',
    },
    {
      name: 'Cisco Networking Fundamentals',
      issuer: 'Cisco',
      status: 'Completed',
      verifyUrl: '',
    },
    {
      name: 'Cisco CCNA – Introduction to Networks',
      issuer: 'Cisco',
      status: 'Currently Learning',
      verifyUrl: '',
    },
  ],
  projects: [
    {
      title: 'LAN Guardian',
      description:
        'A Django-based network monitoring application focused on monitoring devices and network activity. Developed as a collaborative project to provide visibility into local network behavior.',
      technologies: ['Django', 'Python', 'Network Monitoring'],
      github: '',
      accent: '#22d3ee',
      icon: 'lan',
    },
    {
      title: 'NetGuard',
      description:
        'A Flask and SQLite-based network scanning project focused on network discovery and security monitoring, helping identify hosts and services within a network.',
      technologies: ['Flask', 'SQLite', 'Python', 'Network Scanning'],
      github: '',
      accent: '#34d399',
      icon: 'net',
    },
    {
      title: 'Auto SOC SA',
      description:
        'An AI-assisted security detection and classification project developed during a 36-hour hackathon. Focused on detecting, classifying, and evaluating security threats to support SOC-style analysis.',
      technologies: ['Python', 'AI/ML', 'Security Analysis'],
      github: '',
      accent: '#a78bfa',
      icon: 'soc',
    },
    {
      title: 'KeyGuard',
      description:
        'A Linux-based real-time keystroke timing detection research project. Uses keystroke hold times, flight times, and sliding-window analysis to identify suspicious input behavior.',
      technologies: ['Linux', 'Python', 'Behavioral Analysis'],
      github: '',
      accent: '#f472b6',
      icon: 'key',
    },
  ],
  learningJourney: [
    {
      title: 'Building the Foundation',
      text: 'Started with programming fundamentals and Linux, building comfort with the command line and system internals.',
    },
    {
      title: 'Networking & Security Basics',
      text: 'Studied TCP/IP, the OSI model, and network security concepts to understand how data moves and where it can be attacked.',
    },
    {
      title: 'Hands-on Tool Practice',
      text: 'Gained practical exposure to tools like Nmap, Wireshark, Wazuh, Burp Suite, and ProxyChains through labs and internships.',
    },
    {
      title: 'SOC & Blue Team Focus',
      text: 'Currently deepening skills in security monitoring, threat detection, and incident response with a goal of becoming a SOC Analyst.',
    },
  ],
}
