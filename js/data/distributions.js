// From the Distribution Matrix (Strategic Value section). `status` is inferred from the
// badge: GA → 'live', TP → GA → 'in-progress'. The badge text is kept as the last cell.
export default {
  intro: 'The dashboard is no longer "the RHOAI console on OpenShift" — it\'s three packaged products built from one codebase: Red Hat OpenShift AI, Red Hat AI on any Kubernetes (xKS) and AI Grid, and selected by the operator. The Go <strong>Core BFF</strong> is the shared backend behind all of them: it already runs xKS and the AI Grid tenant UI (which grew out of the MaaS Portal), and in RHOAI it is being promoted from a side container to the main backend as Fastify is deprecated.',
  columns: ['Packaging', 'Packages', 'Backend', 'Platform', 'Auth', 'Maturity'],
  rows: [
    {
      name: 'Red Hat OpenShift AI',
      icon: 'platform',
      status: 'live',
      cells: ['Single-container (converging)', 'All packages (MaaS included)', 'Fastify + Core BFF side container → Core BFF', 'OpenShift', 'OAuth / BYO-OIDC', 'GA'],
      jira: ['RHOAIENG-83693', 'RHOAIENG-83695'],
    },
    {
      name: 'Red Hat AI · xKS',
      icon: 'kubernetes-service',
      status: 'in-progress',
      cells: ['Single-container', 'model serving with llm-d', 'Core BFF', 'Any Kubernetes, Azure AKS first', 'Entra ID (OIDC)', 'Tech Preview; MaaS on xKS planned for AKS, EKS, CoreWeave'],
      jira: ['RHAISTRAT-2252', 'RHAISTRAT-1722', 'RHOAIENG-65252'],
    },
    {
      name: 'AI Grid',
      icon: 'tenant',
      // Nov 2026: the MaaS Portal is no longer a separate product; it is the AI Grid tenant UI.
      status: 'in-progress',
      cells: ['Frontend-only (grew out of the MaaS Portal)', 'maas in Grid mode', 'Core BFF', 'Multi-cluster', 'One shared OIDC issuer; no Kubernetes identity', 'Tech Preview'],
      jira: ['RHAISTRAT-2881', 'RHAISTRAT-3103'],
    },
  ],
};
