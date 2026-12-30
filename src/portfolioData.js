/* this file contains all the objects ,
 one object or an array for each container (section) */

const colorContainerData = {
  fontIcon: "fas fa-cog",
  paragraphOne: `Choose your favorite color`,
  paragraphTwo: `default color`,
  paragraphThree: `background`,
};

const defaultColor = {
  // empty: the accent that belongs to the chosen background
  defaultColor: "",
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
    "I build dashboards and real-time web apps with React, Node.js and PostgreSQL. Based in Pune, working at Gupio Services.",
  resumeLink: require("./download/GaneshSabale_Resume.pdf"),
  resumeFileName: "GaneshSabale_Resume.pdf",
  AnchorText: "Download resume",
  projectsLink: "#projects",
  projectsText: "See my work",
};

const headerStats = [
  { id: 1, value: "3+", label: "years of experience" },
  { id: 2, value: "10+", label: "projects delivered" },
  { id: 3, value: "3+", label: "products in production" },
];
/* Work projects have no public links or screenshots, so they have no imgURL. */
const projectsData = [
  {
    id: 5,
    projectName: "SaaS Admin Dashboard",
    icon: "chart",
    category: "Gupio Services, team lead",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Socket.IO"],
    project__info:
      "A real-time SaaS platform for assignments, driver tracking, monitoring, and approval workflows. I led the development.",
    filter__word: "react",
  },
  {
    id: 6,
    projectName: "Client Dashboard",
    icon: "shield",
    category: "Gupio Services, solo project",
    technologies: ["React", "Node.js", "PostgreSQL", "JWT", "Redux"],
    project__info:
      "A secure customer portal with operational analytics, REST API integration, and role-based access. I delivered it independently.",
    filter__word: "react",
  },
  {
    id: 7,
    projectName: "Tech Park Analyzer",
    icon: "pie",
    category: "Gupio Services, reporting",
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
    liveDemoText: "Live demo",
    category: "E-commerce",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the NNNOW online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source code",
    sourceURL: "https://github.com/ganeshsabale99/NNNOWClone",
    filter__word: "javaScript",
  },
  {
    id: 2,
    liveDemo: "https://bespoke-starburst-0ea0ed.netlify.app/",
    projectName: "Clone of SSENSE.com",
    imgURL: require("./images/project2.jpg"),
    liveDemoText: "Live demo",
    category: "E-commerce, team project",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the SSENSE online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source code",
    sourceURL: "https://github.com/AkshayPandey007/UNIT-3-FINAL-SSENSE",
    filter__word: "javaScript",
  },
  {
    id: 3,
    liveDemo: "https://resplendent-gaufre-b3e9ae.netlify.app/",
    projectName: "Clone of MODESENS.com",
    imgURL: require("./images/project3.jpg"),
    liveDemoText: "Live demo",
    category: "E-commerce",
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    project__info:
      "A clone of the MODESENS online store with the full shopping flow: sign up, form validation, and placing an order.",
    sourceCodeText: "Source code",
    sourceURL: "https://github.com/ganeshsabale99/modesens.com-clone-Project",
    filter__word: "javaScript",
  },
  {
    id: 4,
    liveDemo: "https://cerulean-custard-252dcb.netlify.app/",
    projectName: "Clone of NAUKRI.com",
    imgURL: require("./images/project4.png"),
    liveDemoText: "Live demo",
    category: "Job portal",
    technologies: ["React", "Redux", "Chakra UI"],
    project__info:
      "A clone of the Indian job site Naukri.com. Redux Thunk handles the data, and the Masai API handles login and registration.",
    filter__word: "react",
  },
];

const portfolioSection = {
  id: "projects",
  title: "Projects",
  paragraph:
    "The first three are company products, so there is no public link. The others you can open and try.",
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

/* A skill shows its logo from TechList/skillIcons.js. */
const skillGroups = [
  {
    id: 1,
    title: "Frontend",
    icon: "screen",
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
    icon: "server",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "RESTful APIs" },
    ],
  },
  {
    id: 3,
    title: "Databases",
    icon: "database",
    skills: [{ name: "PostgreSQL" }, { name: "Redis" }, { name: "Prisma ORM" }],
  },
  {
    id: 4,
    title: "Languages",
    icon: "code",
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    id: 5,
    title: "Auth and real-time",
    icon: "bolt",
    skills: [
      { name: "JWT" },
      { name: "RBAC" },
      { name: "Socket.IO" },
      { name: "Firebase" },
    ],
  },
  {
    id: 6,
    title: "Tools",
    icon: "sliders",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Jira" },
      { name: "Vercel" },
      { name: "Agile / Scrum" },
    ],
  },
];

const AboutSection = {
  id: "about",
  title: "About me",
  intro:
    "At Gupio Services I led a team of four developers on a SaaS admin dashboard, and built a client dashboard on my own, with analytics, live data and role-based access.",
  paragraphs: [
    "I work across the whole stack: the interface in React, the APIs in Node.js and Express, and the PostgreSQL database behind them.",
    "What I care about most is speed: faster queries, caching, and pages that don’t render more than they need to.",
  ],
  highlights: [
    { id: 2, value: "4", label: "Developers in the team I led", icon: "people" },
    { id: 3, value: "100K+", label: "Daily operations supported", icon: "pulse" },
    { id: 4, value: "80%", label: "Performance improvement", icon: "gauge" },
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
  title: "Resume",
  resumeViewText: "Open in browser",
  resumeAnchorText: "Download PDF",
  resumeFileName: "GaneshSabale_Resume.pdf",
  resumeURL: require("./download/GaneshSabale_Resume.pdf"),
  columns: [
    {
      id: 1,
      title: "Experience",
      icon: "briefcase",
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
      icon: "graduate",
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
  contactText: "Contact",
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
    icon: "linkedin",
    display: "ganesh-sabale",
    socialImg: "fab fa-linkedin",
    socialURL: "https://www.linkedin.com/in/ganesh-sabale-909616211/",
  },
  {
    id: 2,
    socialName: "GitHub",
    icon: "github",
    display: "ganeshsabale99",
    socialImg: "fab fa-github",
    socialURL: "https://github.com/ganeshsabale99",
  },
  {
    id: 3,
    socialName: "Email",
    icon: "mail",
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
    icon: "phone",
    display: "+91 84467 84175",
    socialImg: "fa fa-mobile",
    socialURL: "tel:+918446784175",
  },
];

const copyright = {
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
