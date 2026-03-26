import type { SkillCategory } from '@/types';

export const skills: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', primary: true },
      { name: 'React Native', primary: true },
      { name: 'TypeScript', primary: true },
      { name: 'Vite', primary: true },
      { name: 'HTML / CSS' },
      { name: 'TailwindCSS' },
    ],
  },
  {
    title: 'Backend & Data',
    skills: [
      { name: 'Node.js', primary: true },
      { name: 'Express', primary: true },
      { name: 'PostgreSQL', primary: true },
      { name: 'Prisma' },
      { name: 'Stripe' },
      { name: 'Cloudflare R2' },
      { name: 'Steam OAuth' },
    ],
  },
  {
    title: 'Tools & Learning',
    skills: [
      { name: 'Git', primary: true },
      { name: 'Lua' },
      { name: 'OpenAI API' },
      { name: 'LangChain' },
      { name: 'RAG Pipelines' },
    ],
  },
];
