export default {
  team: 'Dashboard Platform Team',
  short: 'Pewter',
  // The two teams that make up the platform. areas.js tags each area with one of these ids.
  teams: [
    { id: 'pewter', name: 'Pewter', focus: 'Architecture', description: 'The modular frontend, the Dashboard Operator, the Go Core BFF, distributions, manifests and onboarding.' },
    { id: 'monarch', name: 'Monarch', focus: 'Engineering system', description: 'CI and E2E, release sign-off, agentic PR review, dependency and CVE automation, and the monorepo toolchain.' },
  ],
  description: 'Dashboard Platform Team - Building the Foundation for Red Hat OpenShift AI',
  hero: {
    eyebrow: 'Dashboard Platform · Red Hat AI',
    title: 'One platform behind three Red Hat AI products.',
    highlight: 'platform',
    subtitle: 'Two teams own the foundation every dashboard team builds on. <strong>Pewter</strong> builds the architecture: the modular frontend, the Dashboard Operator, the Go Core BFF, distributions, manifests and onboarding. <strong>Monarch</strong> runs the engineering system: CI and E2E, release sign-off, agentic PR review, dependency and CVE automation and the monorepo toolchain.',
    ctas: [
      { label: 'Why a platform', href: '#why', variant: 'primary' },
      { label: 'What lands in 3.6', href: '#releases', variant: 'secondary' },
      { label: 'View on GitHub', href: 'https://github.com/opendatahub-io/odh-dashboard', variant: 'secondary', icon: 'github' },
    ],
  },
  // The hero's isometric stack, bottom → top. `ours` marks our layer (drawn in blue).
  stack: [
    { id: 'openshift', name: 'OpenShift', text: 'The substrate. Operators install through OLM, traffic flows through the Gateway API, and OAuth or OIDC plus RBAC decide who can do what.' },
    { id: 'platform', name: 'RHOAI platform', text: 'The RHOAI operator reconciles every component from the DataScienceCluster, and one platform gateway authenticates every request.' },
    { id: 'components', name: 'Components', text: 'Serving, Models-as-a-Service, model registry, pipelines, workbenches, evaluation and training, each owned by its feature team.' },
    { id: 'dashboard', name: 'Dashboard platform', ours: true, text: 'Our layer. The modular host that loads every team\'s module at runtime, the Go BFFs behind them, the operator that deploys only the enabled modules, and the engineering system every change ships through. More than ten teams ship into it.' },
    { id: 'distributions', name: 'Products', text: 'Two products on one codebase: Red Hat OpenShift AI (the full console, with MaaS inside) and Red Hat AI on any Kubernetes (xKS, Tech Preview). AI Grid, led by the AI Grid team, uses our MaaS Portal as its tenant UI. The Go Core BFF is the shared backend behind all of them.' },
  ],
  stats: [
    { value: '2 + 1', label: 'Products on one codebase, plus the AI Grid tenant UI' },
    { value: '10+', label: 'Teams building on it' },
    { value: '14', label: 'Feature modules' },
    { value: '100%', label: 'PRs reviewed by an agent' },
  ],
  // Section headings and subtitles as they appear on the page.
  sections: {
    about: { title: 'What is Dashboard Platform?', subtitle: 'Two platform teams within the Red Hat AI dashboard: Pewter (architecture) and Monarch (engineering system)' },
    why: { title: 'Why a platform', subtitle: 'The problems the modular architecture answers, and where it goes next' },
    metrics: { title: 'Our Impact', subtitle: 'Enabling teams to deliver faster' },
    modules: { title: 'Enabling RHOAI Features', subtitle: 'Full modular architecture modules powering core RHOAI capabilities' },
    integrations: { title: 'External Integrations', subtitle: 'Our modular architecture enables seamless third-party integration via proxy patterns' },
    kubeflow: { title: 'Kubeflow — Same Platform, Open Source', subtitle: 'The same features as RHOAI, with a Material UI theme for bare Kubernetes. We support module teams contributing upstream and champion PatternFly themed as MUI.' },
    architecture: { title: 'Architecture Overview', subtitle: 'One platform under OpenShift AI, xKS and the MaaS Portal' },
    timeline: { title: 'Our Journey', subtitle: 'Key milestones in building the modular platform — grouped by era, tap a phase to expand' },
    initiatives: { title: 'Current Initiatives', subtitle: 'What we\'re working on now' },
    value: { title: 'Strategic Value', subtitle: 'Why our platform matters — going deeper on OpenShift, and reaching beyond it' },
  },
  links: {
    github: 'https://github.com/opendatahub-io/odh-dashboard',
    slack: '#wg-dashboard-platform',
    modArchLibrary: 'https://github.com/opendatahub-io/mod-arch-library',
    modelRegistry: 'https://github.com/kubeflow/model-registry',
    ambientCode: 'https://github.com/ambient-code',
  },
  footer: [
    { label: 'GitHub', href: 'https://github.com/opendatahub-io/odh-dashboard' },
    { label: 'mod-arch-library', href: 'https://github.com/opendatahub-io/mod-arch-library' },
    { label: 'Model Registry', href: 'https://github.com/kubeflow/model-registry' },
    { label: 'Ambient Code', href: 'https://github.com/ambient-code' },
    { label: 'AI-Readiness', href: 'https://redhat.atlassian.net/browse/RHOAIENG-51627' },
  ],
  footerNote: 'Red Hat OpenShift AI',
};
