export const links = {
  email: 'adr.galus@gmail.com',
  github: 'https://github.com/cancadua',
  linkedin: 'https://www.linkedin.com/in/a-galus',
};

export const tavern = {
  live: 'https://kc-lords-tavern.com/',
  frontend: 'https://github.com/cancadua/fan-site-kings-choice',
  api: 'https://github.com/cancadua/kcfs-alliance-management',
  notes: [
    {
      title: 'Many people, one map',
      text: 'Players plan together on a shared map opened with a short code. When two edits collide, the API re-reads the latest version and applies the change on top, so nobody’s move is lost.',
    },
    {
      title: 'Guides that load as plain HTML',
      text: 'Public pages are prerendered at build time, each with its own address to share. Everything beyond the home page is lazy-loaded.',
    },
    {
      title: 'Fair rewards by numbers',
      text: 'Alliance leaders get a ranked list of who should be rewarded next, scored from activity, time since the last award and rewards already received.',
    },
    {
      title: 'Releases that fail safely',
      text: 'One pipeline builds production and a preview together. If either build breaks, nothing is published and the live site stays as it was.',
    },
  ],
};

export const skills = [
  { title: 'At work', text: 'Angular, TypeScript, RxJS, HTML and CSS, in enterprise ERP systems' },
  { title: 'In my own projects', text: 'C#, ASP.NET Core, Entity Framework Core, PostgreSQL, Docker, GitHub Actions' },
  { title: 'Learning now', text: 'AI agents, distributed systems, Kubernetes, frontend architecture' },
];

export const earlier = [
  {
    name: 'open-blog',
    text: 'The same blog built three times, in MERN, Django and Ruby on Rails, to compare the stacks.',
    code: 'https://github.com/cancadua/open-blog-mern-client',
  },
  {
    name: 'todo-app',
    text: 'A task board with colour themes and drag-to-delete, kept in Redux and local storage.',
    code: 'https://github.com/cancadua/todo-app',
    live: 'https://cancadua.github.io/todo-app/',
  },
  {
    name: 'collect-dog',
    text: 'Collects random dog photos from a public API and sorts them by breed.',
    code: 'https://github.com/cancadua/collect-dog',
    live: 'https://cancadua.github.io/collect-dog/',
  },
];
