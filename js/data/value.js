export default [
  {
    title: 'For Feature Teams',
    icon: 'users',
    description: 'Build and ship a module without waiting on anyone else.',
    points: [
      'Ship independently without blocking other teams',
      'Own your module end-to-end — a federated remote plus its own Go BFF',
      'Shared foundations via mod-arch-library (core, shared, kubeflow)',
      'Quality confidence with automated gates and conformance tests',
      'Two deployment modes — sidecar for dev, standalone for production',
      'Operator-managed lifecycle with per-module health and fault isolation',
      'Automated onboarding — new modules in ~4 hours via Claude Code skills',
    ],
  },
  {
    title: 'For the Organization',
    icon: 'enterprise',
    description: 'One platform layer, every console we ship, faster delivery.',
    points: [
      'Faster delivery with parallel development across 10+ teams',
      'One codebase, no forks — OpenShift AI, xKS and the MaaS Portal behind the AI Grid tenant UI',
      'Two platform teams: Pewter for the architecture, Monarch for the engineering system',
      'Community contribution via an upstream-first approach to Kubeflow',
      'Dashboard Operator enabling independent release cycles',
      'A signed-off operator E2E quality gate (3.6) and an agent reviewing every pull request',
      'OCP 5.0 NetworkPolicies and TLS compliance built in',
    ],
  },
  {
    title: 'For Customers',
    icon: 'user-check',
    description: 'The same reliable, secure experience wherever Red Hat AI runs.',
    points: [
      'Same platform experience on OpenShift, on any Kubernetes (xKS) and in the AI Grid tenant portal',
      'Self-service Models-as-a-Service inside OpenShift AI; its portal grew into the AI Grid tenant UI',
      'Reliability with per-module fault isolation',
      'Built-in observability via Perses dashboards',
      'Secure by default — least-privilege NetworkPolicies and TLS',
      'Operator-managed upgrades with zero downtime',
      'Advanced ML capabilities via AutoML, AutoRAG, Eval-Hub',
    ],
  },
];
