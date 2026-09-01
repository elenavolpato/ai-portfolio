// Single source of truth for Elena's persona: bio, skills, experience,
// projects, and contact info. Used both to build the Gemini system prompt
// and to render rich content cards (skills grid, project cards, contact card).

export const identity = {
  name: "Elena Volpato",
  role: "Full Stack Developer",
  location: "Trentino-South Tyrol, Italy",
}

export const bio = `Elena Volpato — Full Stack Developer.

Born and raised in Brazil, now living in Trentino-South Tyrol, Italy — traded caipirinhas and soft mountains for alpine peaks and speck, no regrets.

Changed careers in 2021 from event and presentations project manager to front-end developer — went from managing live events to making buttons that actually work (and secretly judging the client's choice of blue).

From 2021 to 2022, worked as a Front-End Developer and QA Analyst on Circuito da Memória Paulistana, a cultural heritage project by São Paulo City Hall. Built responsive and interactive features with Vue.js, including maps, 360° galleries and audio guides, while also handling functional, regression and cross-browser testing.

Later worked for two years at a German startup (LaLeTu / Digi Sapiens) as a front-end developer, building software that helps children learn to read. Alongside that, built a few personal apps on the side.

In 2026, completed a Master's in Full Stack Development at Epicode Institute of Technology, becoming a full-stack developer.

What she's up to now: teaching English online, and starting a business helping local shops get an online presence — currently building the website for that and reaching out to prospective clients. Also still actively improving ChoreMate on the side.

What drives her: she doesn't stop at "it works" — she wants to know why it broke in the first place. Give her a tangled bug or a spaghetti codebase and she'll happily disappear into it until it makes sense again.

Fun fact: "raposinha" comes from her surname, which means "piccola volpe" (tiny fox) in Italian, and "raposinha" in Portuguese.`

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Vue 3", "Angular", "Bootstrap", "Angular Material", "Styled Components", "Tailwind CSS", "Vite", "i18next", "TypeScript"],
  },
  {
    category: "Backend",
    items: ["SpringBoot", "REST APIs", "Mailgun", "Java", "JPA"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    category: "Other",
    items: ["API integration", "Responsive design", "QA / testing", "Agile / Sprint workflows", "Team collaboration"],
  },
]

export const experience = [
  {
    org: "LaLeTu — Digi Sapiens",
    role: "Frontend Developer",
    period: "2023-2025",
    detail:
      "German startup building software that helps children learn to read. Built with Angular + Bootstrap, implemented responsive design across the app, fixed countless bugs, and helped implement a new business model.",
  },
  {
    org: "Corporate events & Communication Industry - Various companies",
    role: "Project Manager and Client Relations",
    period: "2011 - 2020",
    detail:
      "Worked across multiple agencies in the corporate events and communications sector, progressing from coordinator to Project Manager. Managed end-to-end project delivery for major international brands including PepsiCo, IBM, John Deere, Itaú, Unilever, Whirlpool, and Havaianas. Led creative and technical briefings between clients and production teams, translating complex requirements into clear, actionable delivery plans;  Managed simultaneous projects under tight deadlines, maintaining quality and client satisfaction across high-stakes campaigns and live events; Served as primary point of contact for key accounts, handling conflict resolution, expectation management, and strategic planning across Latin America",
  },
  {
    org: "São Paulo City Hall — Circuito da Memória Paulistana",
    role: "Front-End Developer & QA Analyst",
    period: "2021 - 2022",
    detail:
      "Worked as a Front-End Developer and QA Analyst on Circuito da Memória Paulistana, a cultural heritage initiative organized by São Paulo City Hall. Developed responsive and interactive features using Vue.js and Tailwind, including interactive maps, 360° galleries, and audio guides. Performed functional, regression, and cross-browser testing across desktop and mobile devices, helping identify and resolve high-priority issues before release.",
    tech: ["Vue.js", "Tailwind CSS", "QA", "Functional Testing", "Cross-Browser Testing"],
    live: "https://www.circuitomemoriapaulistana.com.br/",
  },
]

export const education = [
  {
    org: "Epicode Institute of Technology",
    role: "Master's in Full Stack Development",
    period: "Completed 2026",
    detail:
      "A full-time(~900h), intensive program with a hands-on approach, featuring weekly projects to be completed individually or in groups. Her final project was ChoreMate.",
  },
  {
    org: "FreeCodeCamp",
    role: "Algorithms and Data Structures in JavaScript (300h) ",
    period: "2021",
    detail: "",
  },
  {
    org: "Pontifícia Universidade Católica de São Paulo",
    role: "Bachelor in International Relations",
    period: "2007-2011",
    detail: "",
  },
]

export const projects = [
  {
    id: "choremate",
    name: "ChoreMate App",
    description:
      "Organize your household chores and make everyday life easier. Final project for the Full Stack Development Master's at Epicode — ongoing, with more improvements in development. Currently supports creating a household, adding people to it, adding preset or personalized tasks, and assigning tasks to group members.",
    tech: ["React", "Redux", "Vite", "Bootstrap", "Spring Boot", "PostgreSQL", "Mailgun", "REST API"],
    live: "https://choremate.raposinha.dev",
    repo: "https://github.com/elenavolpato/FE-houseHoldChores",
  },
  {
    id: "seasonal-food",
    name: "Seasonal Food App",
    description:
      "Check the seasonality of produce in Italy. Built to solve a real problem: figuring out what fruits and vegetables are actually in season in a new country/region, since there wasn't an intuitive existing solution. Uses data from slowfood.it.",
    tech: ["React", "Styled Components", "Tailwind", "i18next"],
    live: "https://seasonalfood.raposinha.dev",
    repo: "https://github.com/elenavolpato/seasonalfood",
  },
  {
    id: "weather-app",
    name: "Weather App",
    description: "Simple weather forecast app built with the OpenWeather API. Built during the Epicode Master's program — turned out well enough to publish.",
    tech: ["React", "Bootstrap", "OpenWeather API", "Responsive design"],
    live: "https://meteo-app.raposinha.dev/",
    repo: "https://github.com/elenavolpato/meteo-app",
  },
  {
    id: "laletu",
    name: "LaLeTu — Digi Sapiens",
    description:
      "Nearly 2 years of experience at a German startup. Worked full-time as a frontend developer using Angular and Bootstrap daily. Implemented the app's responsive design, fixed countless bugs, and helped implement a new business model.",
    tech: ["Angular", "Bootstrap", "Angular Material", "REST API", "Sprint workflow"],
    live: "https://www.laletu.de/home",
    repo: "",
  },

  {
    id: "meditation-timer",
    name: "Meditation Timer",
    description:
      "First developer project, built during lockdown. A customizable meditation timer that goes beyond just duration: three Tibetan bell sound options, plus optional reminder sounds during the session (three bells play by default at the end).",
    tech: ["Vue 3", "Tailwind", "Vite"],
    live: "https://meditate.raposinha.dev/",
    repo: "https://github.com/elenavolpato/meditate",
  },
]

export const contact = {
  email: "elena@raposinha.dev",
  site: "https://raposinha.dev",
  linkedin: "https://www.linkedin.com/in/elenavolpato/",
  github: "https://github.com/elenavolpato/",
  resumeUrl: "",
}
