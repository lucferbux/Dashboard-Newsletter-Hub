// Next-release exploration. Sources: Jira (Pewter items with Target Version 3.8, RHAISTRAT strategies targeting 3.7 GA with
// no committed Pewter work yet, AI Grid strategies). Nothing here is committed until it gets a Fix Version.
// owner: 'pewter' = the Dashboard Platform leads it · 'oversight' = we planned it and oversee it, another team builds it
//        · 'shared' = another team owns it and the platform carries it.
export default {
  release: '3.8',
  disclaimer: 'Exploration for RHOAI 3.8 and beyond — themes and Jira candidates, not commitments. Items move to the release explorer once they carry a Fix Version.',
  themes: [
    {
      id: 'boring-architecture',
      title: 'Boring architecture: one backend, one config',
      icon: 'route',
      tone: 'blue',
      owner: 'pewter',
      summary: 'Finish what 3.7 starts: the Core BFF becomes the only dashboard backend, the old config resource is retired, and a product or persona is one profile away.',
      items: [
        { title: 'Core BFF becomes the only dashboard backend (Fastify retired)', status: 'planned', jira: ['RHOAIENG-83695'] },
        { title: 'OdhDashboardConfig deprecated, readers moved, removed by 3.10', status: 'planned', jira: ['RHOAIENG-103079', 'RHOAIENG-103093', 'RHOAIENG-103094'] },
        { title: 'Profiles: named sets of feature flags per environment', status: 'exploring', jira: ['RHOAIENG-103083'] },
        { title: 'Data access redesign and lightweight platform detection', status: 'planned', jira: ['RHOAIENG-83698', 'RHOAIENG-83699'] },
        { title: 'Operator mode with the Core BFF alone', status: 'planned', jira: ['RHOAIENG-83707'] },
      ],
    },
    {
      id: 'beyond-openshift',
      title: 'More of Red Hat AI on any Kubernetes',
      icon: 'kubernetes-service',
      tone: 'orange',
      owner: 'pewter',
      summary: 'After the model deployment UI lands on AKS in 3.7, the next candidates bring more of the product to Kubernetes beyond OpenShift.',
      jira: ['RHAISTRAT-1723'],
      items: [
        { title: 'MaaS UI on xKS', status: 'exploring', jira: ['RHAISTRAT-1723'] },
        { title: 'Quickstart launcher', status: 'exploring', jira: ['RHAISTRAT-1991'] },
        { title: 'Custom organization branding', status: 'exploring', jira: ['RHAISTRAT-3163'] },
      ],
    },
    {
      id: 'ai-grid',
      title: 'MaaS Portal and the AI Grid tenant UI',
      icon: 'regions',
      tone: 'teal',
      owner: 'shared',
      summary: 'AI Grid turns a fleet of GPU clusters into one governed, multi-tenant inference platform, led by the AI Grid team. Its tenant UI is the MaaS Portal we shipped in 3.6. The platform part is what it runs on: the maas-portal distribution and the Core BFF image behind it. The tenant features below are theirs.',
      jira: ['RHAISTRAT-2875'],
      items: [
        { title: 'Tenant user UI: multi-cluster model discovery, API keys, usage', status: 'in-progress', jira: ['RHAISTRAT-2881'] },
        { title: 'Tenant admin UI: users and onboarding', status: 'in-progress', jira: ['RHAISTRAT-2890'] },
        { title: 'Tenant usage page with granular token metrics', status: 'exploring', jira: ['RHAISTRAT-2885'] },
        { title: 'GPUaaS observability: billable, attributable usage per tenant', status: 'exploring', jira: ['RHAISTRAT-2985'] },
      ],
    },
    {
      id: 'project-selector',
      title: 'Unified project selector',
      icon: 'folder',
      tone: 'green',
      owner: 'oversight',
      summary: 'One project selector with OpenShift console parity across every dashboard surface, including xKS and the MaaS Portal. We planned it and defined the implementation; another team builds it with us as overseers.',
      jira: ['RHAISTRAT-2191'],
      items: [
        { title: 'Implementation defined (spike done)', status: 'delivered', jira: ['RHOAIENG-95235'] },
        { title: 'Migrate RHOAI product areas', status: 'planned', jira: ['RHOAIENG-95810'] },
        { title: 'RHAII/xKS parity and namespace fallback', status: 'planned', jira: ['RHOAIENG-95809'] },
        { title: 'Complete migration and release hardening', status: 'planned', jira: ['RHOAIENG-95812'] },
      ],
    },
  ],
};
