export type ProjectCategory = "Full-Stack" | "Backend" | "Frontend";

export interface NavLink {
  label: string;
  href: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  note?: string;
}

export type LucideSkillIconName =
  | "Webhook"
  | "KeyRound"
  | "Lock"
  | "Binary"
  | "Boxes"
  | "Database"
  | "Cpu"
  | "Network";

export type SkillIcon =
  | { kind: "image"; src: string; invertInDark?: boolean }
  | { kind: "lucide"; name: LucideSkillIconName };

export interface SkillItem {
  name: string;
  icon: SkillIcon;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  label?: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface CodingProfile {
  platform: string;
  stats: string[];
  url: string;
}

export interface HackathonEntry {
  title: string;
  event: string;
  project: string;
  description: string;
}

export const portfolio = {
  name: "Swagat Chougule",
  monogram: "SC",
  role: "Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "Competitive Programmer",
    "UI/UX Designer",
  ] as const,
  intro:
    "Full-stack developer building web apps with secure APIs, well-organised data and clean interfaces that people find easy to use.",
  currentExperience: {
    role: "Software Developer Intern",
    company: "The Entrepreneurship Network",
    logoPath: "/ten-logo.png",
    description:
      "Working as a software developer intern, building and improving web features and learning how software is developed in a team.",
  },
  aboutSubtitle: "How I build, what I study and the tools I use.",
  about: [
    "I'm Swagat, an Electronics and Telecommunication Engineering student at Pune Institute of Computer Technology. A lot of what I build is for the web, from the backend to the interface.",
    "On the server side, I work with Node.js and Express.js to design RESTful APIs, use JWT authentication to control who can access what, and store data in MongoDB and MySQL. I also enjoy building the interfaces on top with React.js, Next.js, HTML5, CSS3 and Tailwind CSS, so I can take a feature from the database to the screen.",
    "I write code in C, C++, Java, JavaScript and TypeScript. My everyday tools are VS Code, Git, GitHub and Postman.",
    "Alongside this, I've studied data structures and algorithms, object-oriented programming, database management systems, operating systems and computer networks. I also practise problem solving regularly on LeetCode and CodeChef.",
  ],
  resumePath: "/resume.pdf",
  photoPath: "/photo.jpg",
  photoAlt: "Portrait of Swagat Chougule wearing a dark suit, white shirt, tie, and glasses.",
  contact: {
    email: "swagat.chougule28@gmail.com",
    linkedin: "https://www.linkedin.com/in/swagat-chougule-a099b5347",
    github: "https://github.com/Swagat108",
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Activity", href: "#coding-activity" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
  education: [
    {
      institution: "Pune Institute of Computer Technology",
      degree: "B.Tech in Electronics and Telecommunication Engineering",
      period: "Aug 2024 – Present",
      score: "CGPA 9.33/10",
    },
    {
      institution: "Ichalkaranji High School and Junior College",
      degree: "HSC",
      period: "March 2024",
      score: "85.83%",
    },
    {
      institution: "M.G. Shaha Vidyamandir, Bahubali",
      degree: "SSC",
      period: "March 2022",
      score: "100%",
      note: "Joint state topper, Maharashtra SSC Board 2022",
    },
  ] satisfies EducationItem[],
  skills: [
    {
      category: "Languages",
      items: [
        { name: "C", icon: { kind: "image", src: "/icons/c.svg" } },
        { name: "C++", icon: { kind: "image", src: "/icons/cplusplus.svg" } },
        { name: "Java", icon: { kind: "image", src: "/icons/java.svg" } },
        {
          name: "JavaScript",
          icon: { kind: "image", src: "/icons/javascript.svg" },
        },
        {
          name: "TypeScript",
          icon: { kind: "image", src: "/icons/typescript.svg" },
        },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", icon: { kind: "image", src: "/icons/react.svg" } },
        {
          name: "Next.js",
          icon: {
            kind: "image",
            src: "/icons/nextjs.svg",
            invertInDark: true,
          },
        },
        { name: "HTML5", icon: { kind: "image", src: "/icons/html5.svg" } },
        { name: "CSS3", icon: { kind: "image", src: "/icons/css3.svg" } },
        {
          name: "Tailwind CSS",
          icon: { kind: "image", src: "/icons/tailwindcss.svg" },
        },
        {
          name: "shadcn/ui",
          icon: {
            kind: "image",
            src: "/icons/shadcnui.svg",
            invertInDark: true,
          },
        },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", icon: { kind: "image", src: "/icons/nodejs.svg" } },
        {
          name: "Express.js",
          icon: {
            kind: "image",
            src: "/icons/express.svg",
            invertInDark: true,
          },
        },
        {
          name: "RESTful APIs",
          icon: { kind: "lucide", name: "Webhook" },
        },
        {
          name: "JWT Authentication",
          icon: { kind: "lucide", name: "KeyRound" },
        },
        {
          name: "bcrypt",
          icon: { kind: "lucide", name: "Lock" },
        },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MongoDB", icon: { kind: "image", src: "/icons/mongodb.svg" } },
        { name: "MySQL", icon: { kind: "image", src: "/icons/mysql.svg" } },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git", icon: { kind: "image", src: "/icons/git.svg" } },
        {
          name: "GitHub",
          icon: {
            kind: "image",
            src: "/icons/github.svg",
            invertInDark: true,
          },
        },
        { name: "Postman", icon: { kind: "image", src: "/icons/postman.svg" } },
        { name: "VS Code", icon: { kind: "image", src: "/icons/vscode.svg" } },
      ],
    },
    {
      category: "AI Tools",
      items: [
        {
          name: "ChatGPT",
          icon: {
            kind: "image",
            src: "/icons/chatgpt.svg",
            invertInDark: true,
          },
        },
        {
          name: "Claude",
          icon: { kind: "image", src: "/icons/claude.svg" },
        },
        {
          name: "Gemini",
          icon: { kind: "image", src: "/icons/gemini.svg" },
        },
        {
          name: "Microsoft Copilot",
          icon: { kind: "image", src: "/icons/microsoftcopilot.svg" },
        },
        {
          name: "GitHub Copilot",
          icon: {
            kind: "image",
            src: "/icons/githubcopilot.svg",
            invertInDark: true,
          },
        },
        {
          name: "Antigravity",
          icon: { kind: "image", src: "/icons/antigravity.svg" },
        },
      ],
    },
    {
      category: "Core CS",
      items: [
        {
          name: "Data Structures and Algorithms",
          icon: { kind: "lucide", name: "Binary" },
        },
        {
          name: "Object-Oriented Programming",
          icon: { kind: "lucide", name: "Boxes" },
        },
        {
          name: "Database Management Systems",
          icon: { kind: "lucide", name: "Database" },
        },
        {
          name: "Operating Systems",
          icon: { kind: "lucide", name: "Cpu" },
        },
        {
          name: "Computer Networks",
          icon: { kind: "lucide", name: "Network" },
        },
      ],
    },
  ] satisfies SkillGroup[],
  projectFilters: ["All", "Full-Stack", "Backend"] as const,
  projects: [
    {
      id: "oneatlas",
      title: "OneAtlas",
      category: "Full-Stack",
      description:
        "AI model discovery and intelligence platform. Search, compare and rank LLMs across labs and providers with real pricing, context windows and benchmarks. Built with Next.js, TypeScript, Prisma and PostgreSQL.",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      liveUrl: "https://oneatlas-rho-two.vercel.app/",
      repoUrl: "https://github.com/Swagat108/OneAtlas",
    },
    {
      id: "mystrymessage",
      title: "MystryMessage",
      category: "Full-Stack",
      description:
        "Anonymous messaging platform with public profile links and a private dashboard, so people can get honest feedback. NextAuth, JWT sessions, bcrypt and email OTP verification; 9 REST APIs with Zod validation; AI message suggestions streamed with the OpenAI API and Vercel AI SDK.",
      tags: [
        "Next.js",
        "React",
        "TypeScript",
        "MongoDB",
        "NextAuth",
        "Zod",
        "Resend",
        "OpenAI API",
        "Tailwind CSS",
        "shadcn/ui",
      ],
      liveUrl: "",
      repoUrl: "https://github.com/Swagat108/MystryMessage",
    },
    {
      id: "project-camp-backend",
      title: "Project Camp Backend",
      category: "Backend",
      description:
        "API for managing projects, tasks, subtasks and notes: 30+ REST endpoints, JWT auth with role-based access, file uploads and email notifications.",
      tags: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcrypt",
        "Multer",
        "Nodemailer",
      ],
      liveUrl: "",
      repoUrl: "https://github.com/Swagat108/Project_Camp_Backend",
    },
    {
      id: "vidtube",
      title: "VidTube",
      category: "Backend",
      description:
        "YouTube-like backend with authentication using JWT, bcrypt, and access/refresh tokens. Includes video upload, likes and dislikes, comments, replies, and subscriptions.",
      tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcrypt"],
      liveUrl: "",
      repoUrl: "https://github.com/Swagat108/VidTube",
    },
  ] satisfies ProjectItem[],
  codingProfiles: [
    {
      platform: "LeetCode",
      stats: ["500+ problems", "Peak contest rating 1533", "SQL 50 badge"],
      url: "https://leetcode.com/u/SwagatChougule27/",
    },
    {
      platform: "CodeChef",
      stats: ["300+ problems", "35+ contests", "Peak rating 1248"],
      url: "https://www.codechef.com/users/knot_array_66",
    },
  ] satisfies CodingProfile[],
  hackathon: {
    title: "Hackathon Finalist",
    event: "IEEE TechRush",
    project: "Stock Tracker",
    description:
      "Built a stock tracker web app with live market data, stock comparison, portfolio tracking, and a dashboard in a team of 4 using HTML, CSS, Tailwind CSS, and JavaScript. Reached Round 2 among 70+ teams, the only stock tracking project to qualify.",
  } satisfies HackathonEntry,
} as const;
