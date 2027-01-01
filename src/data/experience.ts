/** Straight from the resume. Nothing here is embellished. */

export type Role = {
  id: string;
  title: string;
  company: string;
  start: string;
  end: string;
  period: string;
  location: string;
  /** One line of context before the detail opens. */
  summary: string;
  points: string[];
  tech: string[];
};

export const roles: Role[] = [
  {
    id: 'cognizant',
    title: 'Programmer Analyst Trainee',
    company: 'Cognizant Technology Solutions',
    start: 'Jan 2026',
    end: 'now',
    period: 'Jan 2026 to now',
    location: 'Chennai, India',
    summary:
      'Building the onboarding and compliance core of an enterprise banking platform in .NET.',
    points: [
      'Engineered core modules of an enterprise Banking Customer Onboarding and KYC Compliance system in .NET Core.',
      'Built the business logic for registration, document tracking, risk-engine scoring and multi-step account approval.',
      'Designed normalised SQL Server schemas with Entity Framework Core code-first, keeping transactional integrity strict.',
      'Developed authenticated REST endpoints on a clean controller, service and repository architecture.',
    ],
    tech: [
      '.NET Core',
      'C#',
      'Entity Framework Core',
      'SQL Server',
      'RESTful APIs',
      'Git',
    ],
  },
  {
    id: 'revive-tek',
    title: 'AI and frontend development intern',
    company: 'Revive Tek Solutions',
    start: 'Apr 2025',
    end: 'Jan 2026',
    period: 'Apr 2025 to Jan 2026',
    location: 'Hyderabad, India',
    summary:
      'Shipped AI-driven CRM and recruitment interfaces, and the generative pipelines behind them.',
    points: [
      'Architected AI-driven CRM platforms and ATS dashboards in React and Tailwind, wired to live REST APIs.',
      'Built generative-AI pipelines for email drafting, resume parsing and scheduling, using the OpenAI API and LangChain.',
      'Improved model accuracy through data preprocessing and prompt engineering, cutting manual HR effort by over 30%.',
    ],
    tech: [
      'React.js',
      'Tailwind CSS',
      'JavaScript',
      'OpenAI API',
      'LangChain',
      'Python',
    ],
  },
];
