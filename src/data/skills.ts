/** The skills on the resume, grouped the same way. No proficiency scores.
 *  `slug` is an official brand mark; without one the tile shows `mono`. */

export type Skill = { name: string; slug?: string; mono?: string };

export type SkillGroup = {
  id: string;
  label: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    label: 'AI',
    skills: [
      { name: 'Python', slug: 'python' },
      { name: 'OpenAI API', slug: 'openai' },
      { name: 'LangChain', slug: 'langchain' },
      { name: 'Gemini AI', slug: 'googlegemini' },
      { name: 'Hugging Face', slug: 'huggingface' },
      { name: 'Prompt Engineering', mono: 'PE' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'C#', slug: 'csharp' },
      { name: 'ASP.NET Core MVC', slug: 'dotnet' },
      { name: 'Entity Framework Core', mono: 'EF' },
      { name: 'ADO.NET', mono: 'AD' },
      { name: 'RESTful APIs', mono: 'API' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React.js', slug: 'react' },
      { name: 'JavaScript ES6+', slug: 'javascript' },
      { name: 'HTML5', slug: 'html5' },
      { name: 'CSS3', slug: 'css' },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
      { name: 'Bootstrap', slug: 'bootstrap' },
      { name: 'Figma', slug: 'figma' },
    ],
  },
  {
    id: 'data',
    label: 'Data and tools',
    skills: [
      { name: 'SQL Server', slug: 'microsoftsqlserver' },
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MySQL', slug: 'mysql' },
      { name: 'Git', slug: 'git' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Postman', slug: 'postman' },
    ],
  },
];
