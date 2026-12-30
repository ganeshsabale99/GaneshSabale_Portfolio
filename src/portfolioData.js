/* this file contains all the objects ,
 one object or an array for each container (section) */

const colorContainerData = {
  fontIcon: "fas fa-cog",
  paragraphOne: `Choose your favorite color`,
  paragraphTwo: `default color`,
  paragraphThree: `background`,
};

const defaultColor = {
  defaultColor: "#3fbcff",
};

const colorList = [
  { id: 1, color: "#fb7813" },
  { id: 2, color: "#f54291" },
  { id: 3, color: "#0779e4" },
  { id: 4, color: "#efa8e4" },
  { id: 5, color: "#fd5e53" },
];

const navbarLinks = [
  { id: 0, navigateTo: "#home", label__span__title: "Home" },
  { id: 1, navigateTo: "#about", label__span__title: "About" },
  { id: 2, navigateTo: "#skills", label__span__title: "Skills" },
  { id: 3, navigateTo: "#projects", label__span__title: "Projects" },
  { id: 4, navigateTo: "#resume", label__span__title: "Resume" },
  { id: 5, navigateTo: "#contact", label__span__title: "Contact" },
];

const logoData = [
  {
    id: 1,
    name__ariaLabel: "Ganesh Sabale",
    first__word: "Ganesh",
    inspan: "Sabale",
  },
];

const headerInfo = {
  imgURL: require("./images/ganesh-profile.jpg"),
  firstName: "Ganesh",
  lastName: "Sabale",
  job: "Full Stack Developer",
  summary:
    "I build scalable, user-centric web applications with modern technologies, turning ideas into real, impactful products.",
  resumeLink: require("./download/GaneshSabale_Resume.pdf"),
  resumeFileName: "GaneshSabale_Resume.pdf",
  fontIcon: "fas fa-download",
  AnchorText: "Download Resume",
  projectsLink: "#projects",
  projectsText: "View Projects",
};

const headerStats = [
  { id: 1, value: "3+", label: "Years of Experience", fontIcon: "fas fa-briefcase" },
  { id: 2, value: "10+", label: "Projects Delivered", fontIcon: "fas fa-layer-group" },
  { id: 3, value: "3+", label: "Products in Production", fontIcon: "fas fa-users" },
];
/* Work projects have no public links or screenshots, so they show a fontIcon instead of imgURL. */
const projectsData = [
  {
    id: 5,
    projectName: "SaaS Admin Dashboard",
    fontIcon: "fas fa-chart-line",
    category: "Gupio Services · Team lead",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Socket.IO"],
    project__info:
      "A real-time SaaS platform for assignments, driver tracking, monitoring, and approval workflows. I led the development.",
    filter__word: "react",
  },
  {
    id: 6,
    projectName: "Client Dashboard",
    fontIcon: "fas fa-user-shield",
    category: "Gupio Services · Solo project",
    technologies: ["React", "Node.js", "PostgreSQL", "JWT", "Redux"],
    project__info:
      "A secure customer portal with operational analytics, REST API integration, and role-based access. I delivered it independently.",
    filter__word: "react",
  },
  {
    id: 7,
    projectName: "Tech Park Analyzer",
    fontIcon: "fas fa-chart-pie",
    category: "Gupio Services · Reporting",
    technologies: ["React", "Node.js", "PostgreSQL"],
    project__info:
      "A reporting and visualization platform. I optimized its SQL queries and cut report generation time by 60%.",
    filter__word: "react",
  },
  {
    id: 1,
    liveDemo: "https://splendid-belekoy-c6fd7a.netlify.app/",
    projectName: "Clone of NNNOW.com",
    imgURL: require("./images/project1.jpg"),
    liveDemoText: "Live Demo",
    category: "E-commerce",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the NNNOW online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source Code",
    sourceURL: "https://github.com/ganeshsabale99/NNNOWClone",
    filter__word: "javaScript",
  },
  {
    id: 2,
    liveDemo: "https://bespoke-starburst-0ea0ed.netlify.app/",
    projectName: "Clone of SSENSE.com",
    imgURL: require("./images/project2.jpg"),
    liveDemoText: "Live Demo",
    category: "E-commerce · Team project",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the SSENSE online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source Code",
    sourceURL: "https://github.com/AkshayPandey007/UNIT-3-FINAL-SSENSE",
    filter__word: "javaScript",
  },
  {
    id: 3,
    liveDemo: "https://resplendent-gaufre-b3e9ae.netlify.app/",
    projectName: "Clone of MODESENS.com",
    imgURL: require("./images/project3.jpg"),
    liveDemoText: "Live Demo",
    category: "E-commerce",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the MODESENS online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source Code",
    sourceURL: "https://github.com/ganeshsabale99/modesens.com-clone-Project",
    filter__word: "javaScript",
  },
  {
    id: 4,
    liveDemo: "https://cerulean-custard-252dcb.netlify.app/",
    projectName: "Clone of NAUKRI.com",
    imgURL: require("./images/project4.png"),
    liveDemoText: "Live Demo",
    category: "Job portal",
    technologies: ["React", "Redux", "Chakra UI"],
    project__info:
      "A clone of the Indian job site Naukri.com. Redux Thunk handles the data, and the Masai API handles login and registration.",
    filter__word: "react",
  },
];

const portfolioSection = {
  title: "projects",
  privateText: "No public demo or code",
  paragraph: "Products from my work, and websites you can try live.",
};

const portfolioList = [
  { id: 1, filtering: ".all", list__word: "All", active: "custom__active" },
  { id: 2, filtering: ".javaScript", list__word: "JavaScript", active: "" },
  { id: 3, filtering: ".react", list__word: "React", active: "" },
];
const SkillsSection = {
  id: "skills",
  title: "Skills",
  // skillsImage: require("./images/skills.png"),
};

/* A skill shows its logo from TechList/skillIcons.js, or its fontIcon if it has no logo. */
const skillGroups = [
  {
    id: 1,
    title: "Frontend",
    fontIcon: "fas fa-desktop",
    skills: [
      { name: "React" },
      { name: "Redux" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: 2,
    title: "Backend",
    fontIcon: "fas fa-server",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "RESTful APIs", fontIcon: "fas fa-exchange-alt" },
    ],
  },
  {
    id: 3,
    title: "Databases",
    fontIcon: "fas fa-database",
    skills: [{ name: "PostgreSQL" }, { name: "Redis" }, { name: "Prisma ORM" }],
  },
  {
    id: 4,
    title: "Languages",
    fontIcon: "fas fa-code",
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL", fontIcon: "fas fa-table" },
    ],
  },
  {
    id: 5,
    title: "Auth & Real-time",
    fontIcon: "fas fa-bolt",
    skills: [
      { name: "JWT" },
      { name: "RBAC", fontIcon: "fas fa-user-shield" },
      { name: "Socket.IO" },
      { name: "Firebase" },
    ],
  },
  {
    id: 6,
    title: "Tools & Workflow",
    fontIcon: "fas fa-tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Jira" },
      { name: "Vercel" },
      { name: "Agile / Scrum", fontIcon: "fas fa-sync-alt" },
    ],
  },
];

const AboutSection = {
  id: "about",
  title: "about me",
  intro:
    "Hello! I’m Ganesh Sabale, a Full Stack Developer building web applications with React.js, Node.js, Express.js, and PostgreSQL.",
  points: [
    {
      id: 1,
      title: "My current role",
      fontIcon: "fas fa-briefcase",
      text:
        "At Gupio Services, I led a team of four developers on a SaaS admin dashboard and independently built a client-facing dashboard with analytics, real-time data views, and role-based access control.",
    },
    {
      id: 2,
      title: "What I build",
      fontIcon: "fas fa-layer-group",
      text:
        "I enjoy working across the whole stack: responsive user interfaces, RESTful APIs, real-time features, and backend services.",
    },
    {
      id: 3,
      title: "What I care about",
      fontIcon: "fas fa-tachometer-alt",
      text:
        "Speed. I make applications faster through query optimization, caching, and frontend rendering improvements.",
    },
  ],
  highlights: [
    { id: 1, value: "3+", label: "Years of experience" },
    { id: 2, value: "4", label: "Developers in the team I led" },
    { id: 3, value: "100K+", label: "Daily operations supported" },
    { id: 4, value: "80%", label: "Performance improvement" },
  ],
};
const AboutServices = {
  title: "services",
};

// const servicesData = [
//   {
//     id: 1,
//     serviceName: "Web development",
//     serviceImg: require("./images/undraw_version_control_9bpv.svg"),
//     serviceDescription:
//       "I can build your ideal website from scratch with the newest technologies.",
//   },
//   {
//     id: 2,
//     serviceName: "GRAPHIC DESIGN",
//     serviceImg: require("./images/undraw_design_notes_8dmv.svg"),
//     serviceDescription:
//       "I can design your website and make it beautiful to right fit your test.",
//   },
//   {
//     id: 3,
//     serviceName: "UX & UI DESIGN",
//     serviceImg: require("./images/undraw_design_tools_42tf.svg"),
//     serviceDescription:
//       "I can make the user interface and experience more appealing to users.",
//   },
//   {
//     id: 4,
//     serviceName: "SEO",
//     serviceImg: require("./images/undraw_file_searching_duff.svg"),
//     serviceDescription: "Can make your website appears on top when searching.",
//   },
// ];

const resumeData = {
  id: "resume",
  resumeInfo: "My experience and education at a glance. The full details are in the PDF.",
  resumeViewText: "View Resume",
  resumeAnchorText: "Download PDF",
  resumeFileName: "GaneshSabale_Resume.pdf",
  resumeURL: require("./download/GaneshSabale_Resume.pdf"),
  columns: [
    {
      id: 1,
      title: "Experience",
      fontIcon: "fas fa-briefcase",
      items: [
        {
          id: 1,
          title: "Full Stack Developer",
          place: "Gupio Services Private Limited",
          date: "Jul 2025 – Present",
          text:
            "Full stack web applications, real-time updates, and backend services. Led a team of four developers.",
        },
        {
          id: 2,
          title: "Software Engineer",
          place: "Yeppers Solutions Private Limited",
          date: "Nov 2022 – Oct 2024",
          text:
            "Responsive React.js features, Node.js and Express.js services, and REST API integration.",
        },
      ],
    },
    {
      id: 2,
      title: "Education",
      fontIcon: "fas fa-graduation-cap",
      items: [
        {
          id: 1,
          title: "Full Stack Web Development",
          place: "Masai School",
          date: "Jan 2022 – Aug 2022",
          text: "Certification from a 1000+ hour bootcamp.",
        },
        {
          id: 2,
          title: "Bachelor of Computer Applications (BCA)",
          place: "Modern College of Arts, Science, and Commerce",
          date: "Jul 2015 – Jul 2018",
          text: "",
        },
      ],
    },
  ],
};

const contactData = {
  id: "contact",
  contactText: "Contact Me",
  intro: "Have a job opening, a project, or a question? Send me a message.",
  copyText: "Copy email",
  copiedText: "Copied!",
  email: "sabaleganesh99@gmail.com",
  form: {
    title: "Send me a message",
    name: "Your name",
    email: "Your email",
    phone: "Mobile number (optional)",
    subject: "Subject (optional)",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Thank you! Your message has been sent.",
    failed: "Sorry, your message could not be sent. Please email me at",
  },
};

const FooterData = {
  FooterText: "Contact Me",
};

const footerSocialData = [
 
  {
    id: 1,
    socialName: "LinkedIn",
    display: "ganesh-sabale",
    socialImg: "fab fa-linkedin",
    socialURL: "https://www.linkedin.com/in/ganesh-sabale-909616211/",
  },
  {
    id: 2,
    socialName: "GitHub",
    display: "ganeshsabale99",
    socialImg: "fab fa-github",
    socialURL: "https://github.com/ganeshsabale99",
  },
  {
    id: 3,
    socialName: "Email",
    display: "sabaleganesh99@gmail.com",
    socialImg: "fa fa-envelope",
    socialURL: "mailto:sabaleganesh99@gmail.com",
  },
  // {
  //   id: 4,
  //   socialName: "twitter",
  //   socialImg: "fab fa-twitter",
  //   socialURL: "https://twitter.com/GaneshSabale99/",
  // },
  {
    id: 4,
    socialName: "Phone",
    display: "+91 84467 84175",
    socialImg: "fa fa-mobile",
    socialURL: "tel:+918446784175",
  },
];

const copyright = {
  first__word: "Copyright",
  second__word: `Ganesh Sabale ${new Date().getFullYear()}`,
};

export {
  defaultColor,
  colorContainerData,
  colorList,
  navbarLinks,
  logoData,
  headerInfo,
  headerStats,
  projectsData,
  portfolioList,
  portfolioSection,
  skillGroups,
  SkillsSection,
  AboutSection,
  AboutServices,
  // servicesData,
  resumeData,
  contactData,
  FooterData,
  footerSocialData,
  copyright,
};
