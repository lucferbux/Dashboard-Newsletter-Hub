// Why a platform: each problem the old dashboard had, and the architectural answer to it.
// `direction` closes the section: where the platform is heading ("boring architecture").
export default {
  intro: 'The dashboard started as one monolith that every team changed. Each problem below got an answer in the architecture, and the answers add up to a platform.',
  items: [
    {
      icon: 'module',
      problem: 'An old monolith carrying years of debt',
      answer: 'Module Federation and a BFF per module',
      description: 'Each feature is a federated module loaded at runtime, with its own Go BFF behind a typed OpenAPI contract. A module can change, ship or fail without touching the others.',
    },
    {
      icon: 'users',
      problem: 'Many teams contributing to one codebase',
      answer: 'Ownership per module',
      description: 'More than ten teams each own their module end to end. The Dashboard Operator deploys only the modules that are enabled and orchestrates the modular UI around them, designed together with the Core Platform team\'s modular operator.',
    },
    {
      icon: 'merge-nodes',
      problem: 'Upstream Kubeflow code that could not be reused',
      answer: 'Upstream first',
      description: 'The same module ships in both places. The Model Registry UI shipped in Kubeflow 1.10 first and then in RHOAI, with PatternFly themed as Material UI upstream.',
    },
    {
      icon: 'learning',
      problem: 'A steep on-ramp: frontend engineers had to learn OpenShift',
      answer: 'Tooling that carries the platform knowledge',
      description: 'A shared library, one monorepo, onboarding skills that bring a new module online in ~4 hours, quality gates and an agentic harness. Teams write their feature; the platform handles the rest.',
    },
  ],
  direction: {
    eyebrow: 'Where it goes',
    title: 'Boring architecture.',
    description: 'In the spirit of Red Hat AI\'s Boring Builds, where you merge code and the build just works: when a team or a PM wants a new feature or a new product, the platform is already there.',
    evidence: [
      { icon: 'kubernetes-service', title: 'xKS', description: 'Red Hat AI on any Kubernetes is built on the existing app shell, Dashboard Operator and Core BFF.' },
      { icon: 'tenant', title: 'AI Grid', description: 'Its tenant UI started from the MaaS Portal code.' },
      { icon: 'rocket', title: 'New teams', description: 'Teams joining the dashboard found modules, BFFs and onboarding ready to use.' },
    ],
    cta: { label: 'The next rails', href: '#roadmap-boring-architecture' },
  },
};
