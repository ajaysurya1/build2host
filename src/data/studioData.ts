export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyPoint {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WEBSITE_WORK_ITEMS: string[] = [
  'Custom business websites',
  'Landing pages and service pages',
  'Responsive, mobile-friendly design',
  'Contact forms and CRM integrations',
  'Website redesign and performance improvements',
];

export const AUTOMATION_WORK_ITEMS: string[] = [
  'Lead capture and follow-up automation',
  'Customer notifications and communication workflows',
  'CRM and back-office automation',
  'Data entry and data transfer automation',
  'Administrative task automation',
  'Business tool and API integrations',
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'We learn your business, requirements, and the problem to solve.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We define the scope, features, and tools.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'We design, develop, integrate, and test.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'We launch the solution and show you how to use it.',
  },
];

export const WHY_POINTS: WhyPoint[] = [
  {
    id: 'requirements',
    title: 'Built around your requirements',
    description: 'No one-size-fits-all packages.',
  },
  {
    id: 'practical',
    title: 'Practical automation',
    description: 'Workflows that solve real operational problems.',
  },
  {
    id: 'quality',
    title: 'Quality in the details',
    description: 'Websites and automations that look right and perform well.',
  },
  {
    id: 'efficient',
    title: 'Efficient delivery',
    description: 'A lean process with clear scoping.',
  },
  {
    id: 'flexible',
    title: 'Flexible collaboration',
    description: 'Scope can adapt as requirements change.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'businesses',
    question: 'What types of businesses do you build websites and automation for?',
    answer:
      'We work with businesses across industries, including service businesses, agencies, and growing companies. We study how your business operates and build around it.',
  },
  {
    id: 'separate',
    question: 'Can I hire you for just a website or just automation?',
    answer:
      'Yes. You can choose website development, business automation, or a combined package. Each project is scoped to your needs.',
  },
  {
    id: 'processes',
    question: 'How do I know what business processes to automate?',
    answer:
      "Start with repetitive tasks, slow follow-ups, or manual data entry. Describe them to us and we'll identify what can realistically be automated.",
  },
  {
    id: 'tools',
    question: 'Which tools and platforms do you work with?',
    answer:
      'We choose tools based on your existing systems and the most practical implementation, including CRMs, forms, messaging tools, and website platforms.',
  },
  {
    id: 'cost',
    question: 'How much does a website or automation project cost?',
    answer:
      "Pricing depends on scope, integrations, and complexity. Our projects typically start from $5.5k. Send a brief and we'll reply with a fixed-price estimate range within one business day.",
  },
  {
    id: 'timeline',
    question: 'How long does a website or automation project take?',
    answer: 'Timelines depend on scope. We confirm a realistic delivery schedule before work begins.',
  },
  {
    id: 'existing',
    question: 'Can you improve or integrate with my existing website or systems?',
    answer:
      'Yes. We can audit your current setup and handle redesigns, integrations, or added automation.',
  },
  {
    id: 'support',
    question: 'Do you offer ongoing support and maintenance?',
    answer: 'Yes. Hosting, maintenance, and ongoing support can be added based on your project.',
  },
];
