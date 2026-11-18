// Extensions: milestone.status ('delivered' | 'planned') where the page marks it
// (Shipped / Completed / Delivered / Planned); phase.open for the phase expanded by default.
export default [
  {
    id: 'foundations',
    period: '2024 Q3 – 2025 Q2',
    title: 'Foundations',
    summary: 'Red Hat enters the Kubeflow community, lands Webpack Module Federation, and ships mod-arch-library and the Turbo monorepo — the groundwork for a modular dashboard.',
    milestones: [
      { date: '2024 Q3', title: 'Kubeflow Contribution Begins', description: 'Red Hat started contributing to Kubeflow, establishing our presence in the open source community.' },
      { date: '2024 Q4', title: 'PatternFly MUI Theme Upstream', description: 'Championed the acceptance of PatternFly themed as MUI as a valid component library upstream in Kubeflow.' },
      { date: '2025 Q1', title: 'Model Registry Shipped to Kubeflow', tag: 'Kubeflow 1.10', description: 'Delivered the complete Model Registry UI to Kubeflow with an MUI theming layer, integrated as a native component in the Kubeflow Central Dashboard.' },
      { date: '2025 Q2', title: 'Module Federation Adoption', description: 'Implemented Webpack Module Federation in ODH Dashboard, establishing the micro-frontend architecture.' },
      { date: '2025 Q2', title: 'mod-arch-library v1.0', description: 'Released the shared library with core utilities, UI components, and theming for ODH, RHOAI, and Kubeflow.' },
      { date: '2025 Q2', title: 'Turbo Monorepo Transformation', description: 'Converted to a Turbo-powered monorepo with shared ESLint, TypeScript, and Jest configurations.' },
    ],
  },
  {
    id: 'modules-in-rhoai',
    period: '2025 Q3 – 2026 Q1',
    title: 'Modular Modules in RHOAI',
    summary: 'Model Registry &amp; Catalog, Gen AI, MaaS, Perses, and MLflow onboard as federated modules — each on its own Go BFF SDK, atop an agentic-ready monorepo.',
    milestones: [
      { date: '2025 Q3', title: 'Model Registry &amp; Model Catalog in RHOAI', tag: 'RHOAI 2.25', description: 'Onboarded Model Registry and Model Catalog as the first modular architecture modules in RHOAI, proving the federated module pattern at scale.' },
      { date: '2025 Q3', title: 'QE Infrastructure', description: 'Deployed the GitHub Actions e2e pipeline, PR cluster infrastructure, nightly AI test analysis, and the Bodies of Water release strategy.' },
      { date: '2025 Q4', title: 'Gen AI Deployment', tag: 'RHOAI 3.0', description: 'First full modular architecture module deployed to production with complete BFF implementation.' },
      { date: '2026 Q1', title: 'MaaS (Models as a Service)', tag: 'RHOAI 3.3', description: 'Delivered the MaaS module with API-based access to AI models through standardized endpoints, with built-in rate limiting and governance. Foundation for the MaaS Portal, whose code later became the AI Grid tenant UI.' },
      { date: '2026 Q1', title: 'Perses Integration', tag: 'RHOAI 3.4 EA1', description: 'Observability dashboards integrated via proxy service architecture for real-time ML workload monitoring.' },
      { date: '2026 Q1', title: 'MLflow Integration', tag: 'RHOAI 3.4 EA1', description: 'Integrated MLflow via iframe embedding with a brand new BFF SDK, enabling experiment tracking and ML lifecycle management within RHOAI Dashboard.' },
      { date: '2026 Q1', title: 'Golang BFF SDK', description: 'New SDK for Golang enabling streamlined Backend for Frontend development across all modules.' },
      { date: '2026 Q1', title: 'Agentic-Ready Monorepo', description: 'Built the agentic harness for the dashboard — CLAUDE.md files, rules, structured workflows, and AI-friendly code patterns across 25 packages. Agentic score improved from 53% to 92%.' },
    ],
  },
  {
    id: 'rhoai-3-4',
    period: 'May 2026',
    title: 'RHOAI 3.4 GA + AI Tooling',
    summary: 'Four new federated modules ship to production, and AI-assisted development becomes standard across the team.',
    milestones: [
      { date: 'May 2026', status: 'delivered', title: 'RHOAI 3.4 GA Release', tag: 'RHOAI 3.4 GA', description: 'Shipped four new federated modules to production: AutoML, AutoRAG, Eval-Hub, and MLflow BFF. All fully integrated with the modular architecture and Go BFF backends.' },
      { date: '2026 Q1-Q2', status: 'delivered', title: 'AI Process &amp; Tooling', description: 'Standardized AI-assisted development across the team: AI PR reviews, AI triage automation, Ambient Code Platform adoption, CLAUDE.md files and structured SDLC workflows across 25 packages.', jira: ['RHOAIENG-50135'] },
    ],
  },
  {
    id: 'operator-pods',
    period: 'Q2 – Aug 2026 · RHOAI 3.5 GA',
    title: 'Operator &amp; Independent Pods',
    summary: 'The Dashboard gains its own standalone operator, every module backend moves to an independent pod, and quality gates land — the biggest architectural shift yet.',
    milestones: [
      { date: '2026 Q2', status: 'delivered', title: 'Main BFF Architecture (Stage 0)', description: 'Collaborating with <strong>partner teams</strong> to establish Stage 0 of the Main BFF — a unified backend-for-frontend layer for the host dashboard. Lays the foundation for migrating host-level API calls from the frontend to a centralized Go BFF.' },
      { date: '2026 Q2', status: 'delivered', title: 'Quality Gates &amp; Auto Dependencies', description: 'Automated quality checks as build gates for all modular architecture modules, and automated dependency update pipelines to reduce maintenance burden.', jira: ['RHOAIENG-48869'] },
      { date: 'August 2026', status: 'delivered', title: 'Dashboard Operator &amp; Independent Pods', tag: 'RHOAI 3.5 GA', description: 'Shipped the standalone Kubernetes operator and independent pod deployments for all module backends — the biggest architectural shift since the project started. Full lifecycle ownership, fault isolation, and per-module scaling. Enables xKS (non-OpenShift Kubernetes) distribution support.', jira: ['RHOAIENG-60566', 'RHOAIENG-38191'] },
    ],
  },
  {
    id: 'platform-team',
    period: 'August 2026 →',
    title: 'Platform Team &amp; Roadmap',
    summary: 'A reorg consolidates platform work under the Dashboard Platform Team; the Core BFF promotion pipeline and Dashboard CR migration chart the path to xKS.',
    milestones: [
      { date: 'August 2026', title: 'Team Reorg — Platform Team Formation', description: 'Organizational reorg consolidates the platform architecture under a dedicated team: Core BFF, Dashboard Operator, Distributions, Modular Architecture, Manifests, and Onboarding. The engineering system (CI and E2E, release sign-off, PR review, dependency automation) completes the platform alongside it.' },
      { date: 'Planned', status: 'planned', title: 'Core BFF Promotion Pipeline', description: 'Three-stage sequential initiative: auth simplification → route audit → Fastify deprecation. Unifies the backend on Go and unlocks clusterless development mode re-add.', jira: ['RHOAIENG-83693', 'RHOAIENG-83694', 'RHOAIENG-83695'] },
      { date: 'Planned', status: 'planned', title: 'Dashboard CR as the one config source', description: 'Move from DSCI/DSC/OLM reads to the Dashboard CR as the single source of configuration, retiring the old config resource and enabling xKS portability. The operator E2E testing planned alongside it shipped in 3.6.', jira: ['RHOAIENG-85600'] },
    ],
  },
  {
    id: 'production-hardening',
    period: 'Oct – Dec 2026 · RHOAI 3.6 GA',
    title: 'Production Hardening',
    badge: 'GA 2 Dec',
    open: true,
    summary: 'An operator E2E gate, least-privilege NetworkPolicies, TLS compliance, MaaS self-service and model-serving federation harden the platform for scale.',
    milestones: [
      { date: 'October 2026', status: 'delivered', title: 'RHOAI 3.6 code freeze', tag: 'RHOAI 3.6', description: 'All 3.6 platform work landed: MaaS Portal self-service, Dashboard Operator E2E, inventory-driven cache, model-serving federation, NetworkPolicies and TLS-Scanner CI, Core BFF xKS readiness. Notebooks 2.0, Data Registry and Data Connect Hub ship as new modules.' },
      { date: 'October 2026', status: 'delivered', title: 'An agent reviews every pull request', tag: 'Engineering system', description: 'Agentic PR review on Fullsend goes live for every <code>odh-dashboard</code> pull request, with the dashboard review skills and CodeRabbit in one comment and a person always deciding. Go dependencies get Dependabot and a govulncheck gate, and CI leaves PSI before its shutdown.', jira: ['RHOAIENG-98886', 'RHOAIENG-80316', 'RHOAIENG-90620'] },
      { date: 'December 2026', status: 'in-progress', title: 'RHOAI 3.6 GA', tag: 'RHOAI 3.6 GA · 2 Dec', description: 'The hardening release ships: the Dashboard Operator E2E gate, operand NetworkPolicies, TLS compliance and MaaS self-service.', jira: ['RHOAIENG-83682', 'RHAISTRAT-1545'] },
    ],
  },
  {
    id: 'stability-3-7',
    period: 'Coming in 3.7',
    title: 'One look, any Kubernetes',
    badge: 'In development',
    open: true,
    summary: 'One look, any Kubernetes, boring builds: the OpenShift console\'s Felt look, the dashboard beyond OpenShift, one backend and one config API, and an engineering system where problems stop at the pull request.',
    milestones: [
      { date: 'November 2026', status: 'in-progress', title: 'Felt + Glass, the OpenShift console\'s new look', tag: 'RHOAI 3.7 EA1', description: 'Felt is on at the dashboard host and shared shell, third-party UI follows it and 17 screens were checked; the appearance menu and PatternFly 6.7 are in review. This site moved to it first.', jira: ['RHAISTRAT-2936', 'RHOAIENG-102002'] },
      { date: 'Coming in 3.7', status: 'in-progress', title: 'xKS: the dashboard on any Kubernetes', tag: 'Red Hat AI on any Kubernetes', description: 'Model deployment UI on Kubernetes beyond OpenShift, starting with AKS, with the Go Core BFF as its backend.', jira: ['RHAISTRAT-2252', 'RHOAIENG-79874'] },
      { date: 'Coming in 3.7', status: 'in-progress', title: 'Operator reliability', description: 'Least privilege, exact status and real-cluster E2E for EA1; metrics, upgrade hygiene and high availability for GA.', jira: ['RHOAIENG-98914', 'RHOAIENG-103345'] },
      { date: 'Coming in 3.7', status: 'in-progress', title: 'Boring builds', tag: 'Engineering system', description: 'Fullsend as the review path with recorded decisions, end-to-end tests gating every pull request, and API contract checks before merge.', jira: ['RHOAIENG-82121', 'RHOAIENG-48874', 'RHOAIENG-100662'] },
    ],
  },
];
