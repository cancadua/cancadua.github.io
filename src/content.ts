export const email = 'adr.galus@gmail.com';

export const contact = [
  { label: email, href: `mailto:${email}`, icon: 'mail' },
  { label: 'github.com/cancadua', href: 'https://github.com/cancadua', icon: 'github' },
  { label: 'linkedin.com/in/a-galus', href: 'https://www.linkedin.com/in/a-galus', icon: 'linkedin' },
] as const;

export const skills = [
  { title: 'At work', tags: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'CSS'] },
  { title: 'In my own projects', tags: ['C#', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'GitHub Actions'] },
  { title: 'Learning now', tags: ['AI agents', 'Distributed systems', 'Kubernetes'] },
];

export interface Project {
  name: string;
  image: string;
  smallImage?: string;
  text: string;
  points?: string[];
  stack?: { part: string; tech: string; host: string }[];
  tags: string[];
  links: { label: string; href: string }[];
}

export const mainProject: Project = {
  name: 'KC Lord’s Tavern',
  image: '/kc-home.webp',
  smallImage: '/kc-home-720.webp',
  text: 'Guides and planning tools for players of the game King’s Choice, from the interface to the API and database.',
  points: [
    'Players plan together on a shared map. When two edits collide, the API merges them, so nobody’s move is lost.',
    'Alliance leaders see who to reward next, scored from activity and past awards.',
    'Public pages are prerendered to HTML, and everything beyond the home page is lazy-loaded.',
  ],
  stack: [
    { part: 'Site', tech: 'Angular 22', host: 'GitHub Pages' },
    { part: 'API', tech: 'ASP.NET Core', host: 'Render' },
    { part: 'Database', tech: 'PostgreSQL', host: 'Neon' },
  ],
  tags: ['TypeScript', 'C#', 'EF Core', 'Docker', 'GitHub Actions'],
  links: [
    { label: 'Visit the site', href: 'https://kc-lords-tavern.com/' },
    { label: 'Frontend code', href: 'https://github.com/cancadua/fan-site-kings-choice' },
    { label: 'API code', href: 'https://github.com/cancadua/kcfs-alliance-management' },
  ],
};

export const earlierProjects: Project[] = [
  {
    name: 'collect-dog',
    image: '/collect-dog.webp',
    text: 'Collects random dog photos from a public API and sorts them by breed.',
    tags: ['JavaScript', 'React', 'RWD'],
    links: [
      { label: 'Demo', href: 'https://cancadua.github.io/collect-dog/' },
      { label: 'Code', href: 'https://github.com/cancadua/collect-dog' },
    ],
  },
  {
    name: 'todo-app',
    image: '/todo-app.webp',
    text: 'A task board with a colour theme for each task. Tasks are removed by dragging them to a delete area, and everything is kept in local storage.',
    tags: ['JavaScript', 'React', 'Redux', 'TailwindCSS'],
    links: [
      { label: 'Demo', href: 'https://cancadua.github.io/todo-app/' },
      { label: 'Code', href: 'https://github.com/cancadua/todo-app' },
    ],
  },
  {
    name: 'open-blog',
    image: '/open-blog.webp',
    text: 'The same blog built three times, in MERN, Django and Ruby on Rails, to compare the stacks.',
    tags: ['React', 'Express', 'Django', 'Ruby on Rails'],
    links: [{ label: 'Code', href: 'https://github.com/cancadua/open-blog-mern-client' }],
  },
];
