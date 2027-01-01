/** Real facts only, straight from the resume. */
export type Credential = { icon: 'award' | 'cap' | 'book' | 'pen'; title: string; detail: string };

export const credentials: Credential[] = [
  { icon: 'award', title: 'Best Project Award', detail: 'Siemens Centre of Excellence, NIT Warangal' },
  { icon: 'pen', title: 'IEEE Design Chair', detail: 'VCE Student Branch' },
  { icon: 'book', title: 'AI for Everyone', detail: 'DeepLearning.AI, taught by Andrew Ng' },
  { icon: 'cap', title: 'B.Tech, Computer Science', detail: 'Vaagdevi College of Engineering, 2021 to 2025, CGPA 8.00' },
];
