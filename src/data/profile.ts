export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE_PATH}${path}`;

export const PROFILE = {
  name: "Md. Shariar Islam Mrida",
  shortName: "SHARIAR MRIDA",
  handle: "@shariar-mrida",
  email: "shariarmrida03@gmail.com",
  location: "Dhaka, Bangladesh",
  statusLine: "Software Developer • AI & Cloud Engineer • Robotics • Founder",
  tagline:
    "Engineering intelligent software, cloud-native web platforms, and embedded robotic systems—bridging machine learning research, startup execution, and technical community leadership.",
  roles: [
    "Full-Stack & ML Engineer",
    "Cloud & DevOps Engineer",
    "Embedded & Robotics Builder",
    "Startup Founder & Technical Mentor",
  ],
  avatar: asset("/assets/profileU.jpeg"),
  lanyardFront: asset("/assets/lanyard-front.png"),
  lanyardStrap: asset("/assets/lanyard-strap.svg"),
  lanyardBack: asset("/assets/lanyard-back.svg"),
  acmLogo: asset("/assets/NSU_ACM_SC.png"),
  nsuLogo: asset("/assets/North_South_University_logo.svg"),
  contrib3d: asset("/assets/profile-night-green.svg"),
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Stats", href: "#stats" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/shariar-mrida",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/github/FFFFFF",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shariar-mrida",
    accent: "#ffffff",
    icon: "https://img.icons8.com/color/48/linkedin.png",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/ShariarMrida",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/leetcode/FFA116",
  },
  {
    label: "ResearchGate",
    href: "https://www.researchgate.net/profile/Md-Shariar-Mrida",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/researchgate/00CCBB",
  },
  {
    label: "NSU ACM SC",
    href: "https://nsusc.acm.org/members/2421566/",
    accent: "#ffffff",
    icon: asset("/assets/NSU_ACM_SC.png"),
  },
  {
    label: "Email",
    href: "mailto:shariarmrida03@gmail.com",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/gmail/EA4335",
  },
  {
    label: "X",
    href: "https://x.com/Shariar_Mrida?t=xnHFLkSDeMXEFhHyd4y8Fg&s=09",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/x/FFFFFF",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/shariar.mrida",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/facebook/1877F2",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shariar.mrida?igsh=MTc3YnAwaTBkbXp4ag==",
    accent: "#ffffff",
    icon: "https://cdn.simpleicons.org/instagram/E4405F",
  },
];

export const TECH_LOGOS_ROW_1 = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg", alt: "C", title: "C" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", alt: "C++", title: "C++" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", alt: "Java", title: "Java" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", alt: "JavaScript", title: "JavaScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", alt: "Python", title: "Python" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", alt: "Node.js", title: "Node.js" },
  { src: "https://cdn.simpleicons.org/express/FFFFFF", alt: "Express.js", title: "Express.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", alt: "React", title: "React" },
  { src: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", alt: "Next.js", title: "Next.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg", alt: "Spring Boot", title: "Spring Boot" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg", alt: "TensorFlow", title: "TensorFlow" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg", alt: "Keras", title: "Keras" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg", alt: "scikit-learn", title: "scikit-learn" },
  { src: "https://cdn.simpleicons.org/kaggle/20BEFF", alt: "Kaggle", title: "Kaggle" },
];

export const TECH_LOGOS_ROW_2 = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", alt: "MySQL", title: "MySQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", alt: "PostgreSQL", title: "PostgreSQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg", alt: "Supabase", title: "Supabase" },
  { src: "https://img.icons8.com/color/96/amazon-web-services.png", alt: "AWS", title: "AWS" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg", alt: "Google Cloud", title: "Google Cloud" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", alt: "Docker", title: "Docker" },
  { src: "https://cdn.simpleicons.org/coolify/A855F7", alt: "Coolify", title: "Coolify" },
  { src: "https://cdn.simpleicons.org/vercel/FFFFFF", alt: "Vercel", title: "Vercel" },
  { src: "https://cdn.simpleicons.org/render/46E3B7", alt: "Render", title: "Render" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg", alt: "Netlify", title: "Netlify" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", alt: "Git", title: "Git" },
  { src: "https://cdn.simpleicons.org/github/FFFFFF", alt: "GitHub", title: "GitHub" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg", alt: "Arduino", title: "Arduino" },
  { src: "https://cdn.simpleicons.org/espressif/E7352C", alt: "ESP32", title: "ESP32" },
  { src: "https://cdn.simpleicons.org/stmicroelectronics/38BDF8", alt: "STM32", title: "STM32" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", alt: "Figma", title: "Figma" },
];

export const SKILL_DOMAINS = [
  {
    title: "Languages",
    accent: "#ffffff",
    items: [
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    ],
  },
  {
    title: "Web & Backend",
    accent: "#ffffff",
    items: [
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/FFFFFF" },
      { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
    ],
  },
  {
    title: "AI / ML & Data",
    accent: "#ffffff",
    items: [
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
      { name: "Keras", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg" },
      { name: "scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "Kaggle", icon: "https://cdn.simpleicons.org/kaggle/20BEFF" },
      { name: "NotebookLM", icon: "https://cdn.simpleicons.org/notebooklm/8AB4F8" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
    ],
  },
  {
    title: "Cloud & DevOps",
    accent: "#ffffff",
    items: [
      { name: "AWS", icon: "https://img.icons8.com/color/96/amazon-web-services.png" },
      { name: "Google Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
      { name: "Coolify", icon: "https://cdn.simpleicons.org/coolify/A855F7" },
      { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/FFFFFF" },
      { name: "Render", icon: "https://cdn.simpleicons.org/render/46E3B7" },
      { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF" },
    ],
  },
  {
    title: "Embedded & Hardware",
    accent: "#ffffff",
    items: [
      { name: "Arduino", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg" },
      { name: "ESP32", icon: "https://cdn.simpleicons.org/espressif/E7352C" },
      { name: "STM32", icon: "https://cdn.simpleicons.org/stmicroelectronics/38BDF8" },
      { name: "Sequential Circuits", icon: "https://img.icons8.com/fluency/48/electronics.png" },
      { name: "Robotics", icon: "https://img.icons8.com/fluency/48/robot-2.png" },
    ],
  },
  {
    title: "Design & Productivity",
    accent: "#ffffff",
    items: [
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
      { name: "Canva", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg" },
      { name: "Adobe Express", icon: "https://img.icons8.com/nolan/96/adobe-spark.png" },
      { name: "MS Word", icon: "https://img.icons8.com/fluency/96/microsoft-word-2019.png" },
      { name: "MS Excel", icon: "https://img.icons8.com/fluency/96/microsoft-excel-2019.png" },
      { name: "MS PowerPoint", icon: "https://img.icons8.com/fluency/96/microsoft-powerpoint-2019.png" },
      { name: "Google Docs", icon: "https://cdn.simpleicons.org/googledocs/4285F4" },
      { name: "Google Sheets", icon: "https://cdn.simpleicons.org/googlesheets/34A853" },
      { name: "Google Slides", icon: "https://cdn.simpleicons.org/googleslides/FBBC04" },
    ],
  },
];

export const HARDWARE_BUILDS = [
  {
    name: "Sequential Circuits",
    status: "Completed",
    tag: "Digital Logic",
    description: "Designed and implemented clocked digital logic systems, including finite state machines and synchronous counters.",
  },
  {
    name: "Line Follower Robot",
    status: "Completed",
    tag: "Autonomous Bot",
    description: "Engineered a PID-controlled autonomous path-tracking robot using embedded microcontrollers and infrared sensor arrays.",
  },
  {
    name: "Robotic Hand",
    status: "In Progress",
    tag: "Mechatronics",
    description: "Developing an articulated, servo-actuated multi-finger robotic hand with closed-loop sensor feedback.",
  },
  {
    name: "AI-Powered Drone",
    status: "In Progress",
    tag: "Edge AI • UAV",
    description: "Building an autonomous quadcopter integrating embedded flight control with onboard computer vision and edge AI.",
  },
];

export interface ExperienceRole {
  title: string;
  dates: string;
  points: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface ExperienceItem {
  organization: string;
  href?: string;
  logo?: string;
  period: string;
  badge: string;
  accent: string;
  featured: boolean;
  roles: ExperienceRole[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    organization: "NSU ACM Student Chapter",
    href: "https://nsusc.acm.org/members/2421566/",
    logo: asset("/assets/NSU_ACM_SC.png"),
    period: "2025 – Present",
    badge: "Leadership",
    accent: "#ffffff",
    featured: true,
    roles: [
      {
        title: "Sub-Executive, Team Provision",
        dates: "2026 – Present",
        points: [
          "Leading chapter-wide logistics, resource provisioning, and operational execution for flagship technical events and initiatives.",
        ],
      },
      {
        title: "Coordinator, Research & Development (R&D)",
        dates: "2026 – Present",
        points: [
          "Coordinating student research initiatives, technical workshops, and CSE academic mentorship programs.",
        ],
      },
      {
        title: "Coordinator, Web",
        dates: "2026 – Present",
        points: [
          "Overseeing web architecture, development, and digital infrastructure—including building the latest official NSU ACM Student Chapter website.",
        ],
        link: {
          label: "Latest Build • nsusc.acm.org",
          href: "https://nsusc.acm.org/",
        },
      },
      {
        title: "Academic Mentor, Research & Development (R&D)",
        dates: "2025 – 2026",
        points: [
          "Conducted academic review sessions and hands-on programming workshops while authoring structured CSE learning materials.",
        ],
      },
      {
        title: "Senior Member, Team Provision",
        dates: "2025 – 2026",
        points: [
          "Contributed to Technovation's web platform and supported operational logistics for chapter-wide events.",
        ],
      },
    ],
  },
  {
    organization: "The Scientific Classroom - TSC",
    logo: asset("/assets/TSC.jpeg"),
    period: "October 2026",
    badge: "Instructor",
    accent: "#ffffff",
    featured: false,
    roles: [
      {
        title: "Machine Learning Instructor",
        dates: "October 2026",
        points: [
          "Instructed the \"Step Into Machine Learning\" course, guiding students through foundational machine learning concepts and practical end-to-end workflows.",
        ],
      },
    ],
  },
  {
    organization: "EpiderAI",
    period: "2025 – Present",
    badge: "Founder • Pre-Seed Grant • UIHP",
    accent: "#ffffff",
    featured: false,
    roles: [
      {
        title: "Founder",
        dates: "2025 – Present",
        points: [
          "Founded an AI-driven skincare technology startup focused on intelligent skin analysis and personalized care recommendations.",
          "Awarded a Pre-Seed Grant and currently incubating under UIHP (Government Startup Incubator).",
        ],
      },
    ],
  },
  {
    organization: "InverseMe",
    period: "2025",
    badge: "Coordinator • NSU Startups Next",
    accent: "#ffffff",
    featured: false,
    roles: [
      {
        title: "Operations Coordinator",
        dates: "2025",
        points: [
          "Coordinated core operations, planning, and execution for a mental health technology startup.",
          "Graduated from NSU Startups Next as part of the 2025 cohort.",
        ],
      },
    ],
  },
  {
    organization: "ZeroDevs",
    href: "https://www.elevatesocialclubs.com/",
    logo: asset("/assets/ZeroDevs.png"),
    period: "2025",
    badge: "Web Development",
    accent: "#ffffff",
    featured: false,
    roles: [
      {
        title: "Web Developer — Elevate Social Clubs",
        dates: "2025",
        points: [
          "Engineered my first production website, Elevate Social Clubs, under ZeroDevs—delivering a modern, responsive web platform.",
        ],
        link: {
          label: "First Build • elevatesocialclubs.com",
          href: "https://www.elevatesocialclubs.com/",
        },
      },
    ],
  },
  {
    organization: "Smart Study Academy",
    period: "2024",
    badge: "ICT Instructor",
    accent: "#ffffff",
    featured: false,
    roles: [
      {
        title: "HSC-Level ICT Instructor",
        dates: "2024",
        points: [
          "Instructed HSC-level Information & Communication Technology (ICT), covering Computer Fundamentals, Number Systems, Networking, HTML, and C Programming.",
        ],
      },
    ],
  },
];

export const EDUCATION = [
  {
    institution: "North South University",
    degree: "Bachelor of Science in Computer Science and Engineering",
    period: "2024 – 2028",
    highlight: "25% Merit Scholarship",
    logo: asset("/assets/North_South_University_logo.svg"),
    accent: "#ffffff",
    featured: true,
  },
  {
    institution: "Uttara High School and College",
    degree: "Higher Secondary Certificate (Science)",
    period: "2021 – 2023",
    highlight: "Science Division",
    logo: asset("/assets/UHSC.png"),
    accent: "#ffffff",
    featured: false,
  },
  {
    institution: "Uttara High School and College",
    degree: "Secondary School Certificate (Science)",
    period: "2019 – 2021",
    highlight: "Science Division",
    logo: asset("/assets/UHSC.png"),
    accent: "#ffffff",
    featured: false,
  },
];

export const SOFT_SKILLS = [
  "Leadership",
  "Strategic Planning",
  "Problem Solving",
  "Team Management",
  "Teaching",
  "Patient Mentor",
  "Effective Communicator",
  "Event Coordination",
  "Logistics",
  "Self-Motivated Learner",
  "Collaborative Team Player",
];
