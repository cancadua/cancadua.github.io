export const email = 'adr.galus@gmail.com';

export const contact = [
  { label: email, href: `mailto:${email}`, icon: 'mail' },
  { label: 'github.com/cancadua', href: 'https://github.com/cancadua', icon: 'github' },
  { label: 'linkedin.com/in/a-galus', href: 'https://www.linkedin.com/in/a-galus', icon: 'linkedin' },
] as const;

export const skills = [
  { title: 'At work', items: 'Angular, TypeScript, RxJS, HTML, CSS' },
  { title: 'In my own projects', items: 'C#, ASP.NET Core, EF Core, PostgreSQL, Docker, GitHub Actions' },
  { title: 'Learning now', items: 'AI agents, distributed systems, Kubernetes' },
];

export const experience = [
  {
    role: 'Frontend engineer',
    company: 'ERP software company',
    date: 'March 2023 – present',
    text: 'I build the frontend of a genuinely complex enterprise system in Angular, TypeScript and RxJS. Its business rules are highly specific and the requirements keep changing. Making that work in a clear interface is what I enjoy most.',
  },
];

export const tavern = {
  name: 'KC Lord’s Tavern',
  date: 'June 2025 – present',
  text: 'Guides and planning tools for players of the game King’s Choice, from the interface to the API and database. Behind a login, alliance leaders also track rewards and see who to award next.',
  features: [
    {
      title: 'Event guides',
      text: 'Rules, numbers and strategy, prerendered to HTML at build time.',
      image: 'tavern-home',
      alt: 'Home page with a search field over an illustration of a medieval tavern',
    },
    {
      title: 'Shared map',
      text: 'Players plan together. When two edits collide, the API merges them.',
      image: 'tavern-map',
      alt: 'Planning board with cities split into populated and vacant',
    },
    {
      title: 'Score calculator',
      text: 'Turns planned energy into points and shows the next goal within reach.',
      image: 'tavern-score',
      alt: 'Calculator with energy settings on the left and the resulting score on the right',
    },
    {
      title: 'Daily plan',
      text: 'A checklist of daily and weekly tasks that starts over by itself.',
      image: 'tavern-guide',
      alt: 'Daily and weekly plan with a list of tasks to tick off',
    },
  ],
  stack: [
    { part: 'Site', tech: 'Angular 22', host: 'GitHub Pages' },
    { part: 'API', tech: 'ASP.NET Core', host: 'Render' },
    { part: 'Database', tech: 'PostgreSQL', host: 'Neon' },
  ],
  links: [
    { label: 'Visit the site', href: 'https://kc-lords-tavern.com/' },
    { label: 'Frontend code', href: 'https://github.com/cancadua/fan-site-kings-choice' },
    { label: 'API code', href: 'https://github.com/cancadua/kcfs-alliance-management' },
  ],
};

/** Newest first. Dates are the first and last commit. */
export const earlierProjects = [
  {
    name: 'todo-app',
    date: 'February 2023',
    image: '/todo-app.webp',
    text: 'A task board with a colour for each task and drag-to-delete, kept in local storage.',
    tech: 'JavaScript, React, Redux, Tailwind CSS',
    links: [
      { label: 'Demo', href: 'https://cancadua.github.io/todo-app/' },
      { label: 'Code', href: 'https://github.com/cancadua/todo-app' },
    ],
  },
  {
    name: 'open-blog',
    date: 'November 2022 – February 2023',
    image: '/open-blog.webp',
    text: 'The same blog built three times, in MERN, Django and Ruby on Rails, to compare the stacks.',
    tech: 'React, Express, Django, Ruby on Rails',
    links: [{ label: 'Code', href: 'https://github.com/cancadua/open-blog-mern-client' }],
  },
  {
    name: 'collect-dog',
    date: 'May 2022 – February 2023',
    image: '/collect-dog.webp',
    text: 'Collects random dog photos from a public API and sorts them by breed.',
    tech: 'JavaScript, React',
    links: [
      { label: 'Demo', href: 'https://cancadua.github.io/collect-dog/' },
      { label: 'Code', href: 'https://github.com/cancadua/collect-dog' },
    ],
  },
];
