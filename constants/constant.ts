import { SiGithub, SiYoutube, SiLinkedin, SiTiktok, SiTelegram } from "react-icons/si";
import { FaIdBadge } from "react-icons/fa"; 


import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaFigma,
  FaPhp,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiMysql,
  SiPostgresql,
  SiVite,
  SiShadcnui,
  SiLaravel,
} from "react-icons/si";

export const social = [
  { icon: SiGithub, path: "" },
  { icon: SiYoutube, path: "" },
  { icon: SiLinkedin, path: "" },
  { icon: SiTiktok, path: "" },
  { icon: SiTelegram, path: "" },
];


export const NavLinks =[
    {
        id:1,
        label:"Home",
        url:"/"
    },
    {
        id:2,
        label:"Services",
        url:"/Services"
    },
    {
        id:3,
        label:"Resume",
        url:"/Resume"
    },
    {
        id:4,
        label:"Works",
        url:"/Works"
    },
   
    {
        id:5,
        label:"Contact",
        url:"/Contact"
    },
]

export const statsItems = [
    {
        num: 12,
        text: "Experience"
    },
    {
        num: 13,
        text: "Projects completd"
    },
    {
        num: 8,
        text: "Technologies mastered"
    },
    {
        num: 200,
        text: "Code commits"
    },
]

export const services = [
  {
    num: "01",
    title: "front End",
    description: "Front-End Development focuses on building responsive, user-friendly, and visually appealing interfaces using modern technologies. I create fast, accessible, and scalable web experiences with clean code and optimized performance across all devices.",
    path: "/services/web-development",
  },
  {
  num: "02",
  title: "Back End",
  description: "Back-End Development focuses on building secure, scalable, and efficient server-side applications. I develop robust APIs, manage databases, and implement business logic to ensure reliable performance and smooth data flow.",
  path: "/services/back-end-development",
},
 {
  num: "03",
  title: "UX/UI Design",
  description: "Designing clean, intuitive, and user-centered digital experiences that focus on usability, accessibility, and visual clarity.",
  path: "/services/ui-ux",
}
  
];

export const experains = [
  {
    icon: FaIdBadge,
    tital: "My experience",
    descrip: "I have no exprience",
  },
];

export const education = [
  {
    tital: "My Education",
    descrip:
      "My Education",
    primarySch: [
      {
        instituation: "Norton university",
        degree: "Software Development",
        duration: "2023 - Present",
      },
      {
        instituation: "Samaki Meanchey High School",
        degree: "High School Graduate",
        duration: "2020 - 2022",
      },
    ],
    items: [
      {
        instituation: "Online course",
        degree: "Full Stack",
        duration: "2024",
      },
      {
        instituation: "Online course",
        degree: "Front-end",
        duration: "2023",
      },
      {
        instituation: "Online Course",
        degree: "Back-end with Laravel",
        duration: "Currently Learning (2024)",
      },
      {
        instituation: "ETEC center",
        degree: "Basic proggraming C/C++",
        duration: "2022",
      },
    ],
  },
];


export const skills = [
  {
    title: "My Skills",
    description:
      "Technologies and tools I use to build modern, responsive, and scalable web applications.",
    skillList: [
      { icon: FaHtml5, name: "HTML5" },
      { icon: FaCss3Alt, name: "CSS3" },
      { icon: FaJs, name: "JavaScript" },
      { icon: FaReact, name: "React" },
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiTailwindcss, name: "Tailwind CSS" },
      { icon: FaBootstrap, name: "Bootstrap" },
      { icon: SiShadcnui, name: "shadcn/ui" },
      { icon: SiVite, name: "Vite" },
      { icon: FaNodeJs, name: "Node.js" },
      { icon: FaPhp, name: "PHP" },
      { icon: SiLaravel, name: "Laravel" },
      { icon: SiMysql, name: "MySQL" },
      { icon: SiPostgresql, name: "PostgreSQL" },
      { icon: FaFigma, name: "Figma" },
    ],
  },
];

// constants/constant.js
export const aboutItem = {
  title: "About Me",
  description:
    "I am a passionate web developer focused on building modern, responsive, and user-friendly web applications.",

  info: [
    {
      fieldName: "Name:",
      fieldValue: "Sim Vibol",
    },
    {
      fieldName: "Email:",
      fieldValue: "admin@gmail.com",
    },
    {
      fieldName: "Number Phone:",
      fieldValue: "+885 777 *** 20",
    },
    {
      fieldName: "Location:",
      fieldValue: "Cambodia",
    },
    {
      fieldName: "Experience:",
      fieldValue: "Junior Developer",
    },
    {
      fieldName: "Freelance:",
      fieldValue: "Available",
    },
    {
      fieldName: "languages:",
      fieldValue: "Khmer, English",
    },
  ],
};




// data/projects.js
export const projects = [
  {
    id: 1,
    image: "/login/log1.png",
    title: "Login Page",
    description: "A responsive login page with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/projact_1_Login/",
    githubUrl: "https://github.com/vibol-YT/projact_1_Login.git",
  },
  {
    id: 2,
    image: "/login/log2.png",
    title: "Home Page",
    description: "Responsive home page with modern design and interactive features with HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/projact_2_LoginHomePage/",
    githubUrl: "https://github.com/vibol-YT/projact_2_LoginHomePage.git",
  },
  {
    id: 3,
    image: "/login/log3.png",
    title: "Login Page",
    description: "a responsive login page with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/website_loginform/",
    githubUrl: "https://github.com/vibol-YT/website_loginform.git",
  },
  {
    id: 4,
    image: "/login/log4.png",
    title: "Profile Page",
    description: "Full stack ecommerce application with Firebase backend.",
    liveUrl: "https://your-shop.com",
    githubUrl: "https://github.com/yourname/ecommerce.git",
  },

]

export const profiles = [
  {
    id: 1,
    image: "/login/pro1.png",
    title: "Profile Page",
    description: "A responsive profile page with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/website_profile/",
    githubUrl: "https://github.com/vibol-YT/website_profile.git",
  },
  {
    id: 2,
    image: "/login/pro2.png",
    title: "Profile Page",
    description: "A responsive profile page with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/website-portfolio/",
    githubUrl: "https://github.com/vibol-YT/website-portfolio.git",
  },
  
]

export const FrontendProjects = [
  {
    id: 1,
    image: "/login/fron1.png",
    title: "Pastry World",
    description: "A responsive pastry world website with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/project_8_PastyWorld/#home",
    githubUrl: "https://github.com/vibol-YT/project_8_PastyWorld.git",
  },
  {
    id: 2,
    image: "/login/fron2.png",
    title: "Website Menu Fruit and Vegetable",
    description: "A responsive website menu for fruits and vegetables with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/Menu-Website-Fruits-and-Vegetable/",
    githubUrl: "https://github.com/vibol-YT/Menu-Website-Fruits-and-Vegetable.git",
  },
  {
    id: 3,
    image: "/login/fron3.png",
    title: "Responsive Shoes Store",
    description: "A responsive website for a shoes store with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://vibol-yt.github.io/projact_5_Responsive_website/",
    githubUrl: "https://github.com/vibol-YT/projact_5_Responsive_website.git",
  },
  {
    id: 4,
    image: "/login/fron4.png",
    title: "Modern Landing website",
    description: "A responsive modern landing website with modern design and interactive features using HTML and CSS.",
    liveUrl: "https://modern-landing-website.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/modern-landing-website.git",
  },
  
]

export const ItemReactProject = [
  {
    id: 1,
    image: "/login/react1.png",
    title: "Car Sell Website",
    description: "A responsive car sell website with modern design and interactive features using react and tailwind css .",
    liveUrl: "https://website-car-sell.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/website-car-sell.git",
  },
  {
    id: 2,
    image: "/login/react2.png",
    title: "Real Estate Website",
    description: "A responsive real estate website with modern design and interactive features using react and tailwind css .",
    liveUrl: "https://real-estate-website-wine-two.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/real-estate-website.git",
  },
  {
    id: 3,
    image: "/login/react3.png",
    title: "Pro Smart Watch Website",
    description: "A responsive pro smart watch website with modern design and interactive features using react and tailwind css .",
    liveUrl: "https://pro-smartwacth-website.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/pro-smartwacth-website.git",
  },
  {
    id: 4,
    image: "/login/react4.png",
    title: "Outdoor Travel Website",
    description: "A responsive outdoor travel website with modern design and interactive features using react and tailwind css .",
    liveUrl: "https://outdoor-travel.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/Outdoor-travel.git",
  },
  {
    id: 5,
    image: "/login/react5.png",
    title: "Food Eat Website",
    description: "A responsive food eat website with modern design and interactive features using react and tailwind css .",
    liveUrl: "https://food-eat-website.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/food-eat-website.git",
  },
]


export const SystemProjects = [
  {
    id: 1,
    image: "/login/dash1.png",
    title: "Admin Dashboard",
    description: "A responsive admin dashboard with modern design and interactive features using react, framotion and tailwind css.",
    liveUrl: "https://admin-dashboard-mzui.vercel.app/",
    githubUrl: "https://github.com/vibol-YT/admin-dashboard.git",
  },
  
]

export const UiProjects = [
  {
    id: 1,
    image: "/login/ui1.png",
    title: "Simple UI Figma Design",
    description: "A simple UI design created using Figma, showcasing a clean and modern interface with intuitive user experience.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    image: "/login/ui2.png",
    title: "Simple UI Figma Design",
    description: "A simple UI design created using Figma, showcasing a clean and modern interface with intuitive user experience.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    image: "/login/ui3.png",
    title: "Simple UI Figma Design",
    description: "A simple UI design created using Figma, showcasing a clean and modern interface with intuitive user experience.",
    liveUrl: "#",
    githubUrl: "#",
  },
]
