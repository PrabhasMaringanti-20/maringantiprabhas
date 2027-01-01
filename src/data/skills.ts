/** The skills on the resume, grouped the same way. No proficiency scores. */

export type SkillGroup = {
  id: string;
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    label: 'AI',
    skills: [
      'Python',
      'OpenAI API',
      'LangChain',
      'Gemini AI',
      'Hugging Face',
      'Prompt Engineering',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      'C#',
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'ADO.NET',
      'RESTful APIs',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      'React.js',
      'JavaScript ES6+',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Figma',
    ],
  },
  {
    id: 'data',
    label: 'Databases and tools',
    skills: [
      'SQL Server',
      'PostgreSQL',
      'MySQL',
      'Git',
      'Docker',
      'Postman',
    ],
  },
];
