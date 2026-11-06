// Red Hat OpenShift AI — the main product page. Screens are the real console rebuilt with PatternFly (js/screens.js),
// animated by js/scenes.js. Models-as-a-Service is a capability of OpenShift AI: its section (#maas) follows a request
// through the gateway and shows the developer, AI engineer and admin screens.
import { html, icon, rhIcon, curve, travel, sleep, $, $$, mountScrolly, mountSeg, toggleGroup, label, reduced } from '../lib.js';
import { consoleWindow, go } from '../console.js';
import * as S from '../screens.js';
import * as Sc from '../scenes.js';
import { productsQuad, platformSection, mountPlatform } from '../shared.js';

const STEPS = [
  { k: 'Find', t: 'Start from the right model.', p: 'The AI hub catalog knows what every model can do — text generation, tool calling, vision, embeddings — and which ones Red Hat has validated on your hardware. MCP servers live in a governed catalog next to them.', scene: Sc.find, feat: [['AI hub'], ['Model catalog'], ['MCP servers']] },
  { k: 'Deploy', t: 'One wizard. Every runtime.', p: 'Pick hardware, a serving runtime and KServe or llm-d for distributed inference. Tool-calling arguments come pre-filled from the catalog, and one checkbox publishes the model through Models-as-a-Service.', scene: Sc.deploy, feat: [['Model serving'], ['llm-d'], ['Hardware profiles']] },
  { k: 'Share', t: 'Every model, a product.', p: 'Models and MCP servers become AI asset endpoints. Teams get API keys with subscriptions and token limits; you keep one place to govern them.', scene: Sc.share, feat: [['AI asset endpoints'], ['Models-as-a-Service']] },
  { k: 'Build', t: 'From a chat to an agent.', p: 'The Gen AI studio Playground lets you try models with your documents and MCP tools, compare them side by side, and take the generated code to your application.', scene: Sc.build, feat: [['Gen AI studio', 'green'], ['MCP'], ['RAG'], ['Guardrails']] },
  { k: 'Evaluate', t: 'Know before you ship.', p: 'EvalHub runs curated benchmark collections and your own, follows every run live, and keeps the results next to the model.', scene: Sc.evaluate, feat: [['Evaluations', 'orange']] },
  { k: 'Automate', t: 'Let the platform find the best answer.', p: 'AutoRAG tries retrieval patterns on your documents and ranks them; AutoML does the same for tabular data. Deploy the winner, or save it as a notebook.', scene: Sc.automate, feat: [['AutoRAG', 'green'], ['AutoML', 'green']] },
];

const PERSONAS = {
  ds: { name: 'Data scientist', icon: 'Experiment', current: 'projects', screen: S.workbenches,
    can: ['Open a GPU workbench in seconds, with your connections ready.', 'Turn notebooks into pipelines and track every run in experiments.', 'Let AutoML find a model and register it.'] },
  ai: { name: 'AI engineer', icon: 'ModelConnectionRocket', current: 'models', screen: () => S.deployments(),
    can: ['Pick a model by what it can do, not by its name.', 'Deploy it with KServe or llm-d from one wizard.', 'Prove it with evaluations before anyone depends on it.'] },
  agent: { name: 'Agent developer', icon: 'AiChatbot', current: 'playground', screen: () => S.playground({ tab: 'MCP' }),
    can: ['Prototype with documents and MCP tools in the Playground.', 'Compare models side by side on the same prompt.', 'Call governed models with your own API key.'] },
  admin: { name: 'Platform admin', icon: 'Permissions', current: 'hwprofiles', screen: S.hardwareProfiles,
    can: ['Enable only the features your teams need — nothing else runs.', 'Share GPUs fairly with hardware profiles and queues.', 'Govern models, MCP servers and access with MaaS subscriptions.'] },
};

// Features → the DataScienceCluster components they need (gates from the operator's module registry).
// pod: false = the feature runs inside the console, without a backend pod of its own.
const MODS = [
  { id: 'genAi', name: 'Gen AI Studio', d: 'Playground and AI asset endpoints', comps: [], on: true },
  { id: 'maas', name: 'Models-as-a-Service', d: 'Subscriptions, API keys, quotas', comps: ['aigateway.modelsAsAService'], on: true },
  { id: 'modelRegistry', name: 'AI Hub', d: 'Model catalog, registry, MCP servers', comps: ['aiHub'], on: true },
  { id: 'modelServing', name: 'Model serving', d: 'vLLM, NIM and llm-d deployments', comps: ['kserve'], on: true, pod: false },
  { id: 'evalHub', name: 'EvalHub', d: 'Needs TrustyAI', comps: ['trustyai'], on: false },
  { id: 'autorag', name: 'AutoRAG', d: 'Needs pipelines · brings Gen AI Studio', comps: ['aipipelines'], needs: ['genAi'], on: false },
  { id: 'automl', name: 'AutoML', d: 'Needs pipelines', comps: ['aipipelines'], on: false },
  { id: 'notebooks', name: 'Workbenches', d: 'Notebooks and IDEs on GPUs', comps: ['workbenches'], on: false },
  { id: 'mlflow', name: 'MLflow', d: 'Needs the MLflow operator', comps: ['mlflowoperator'], on: false },
];
/* ---------- Models-as-a-Service ---------- */
async function maasKey(win, live) {
  await go(win, { current: 'apikeys', body: S.apiKeys() });
  await sleep(1000);
  const b = $('[data-create-key]', win); b?.classList.add('is-pressed'); await sleep(400); b?.classList.remove('is-pressed');
  if (!live()) return;
  $('[data-keys-table] tbody', win).insertAdjacentHTML('afterbegin', S.keyRow());
  await sleep(500);
  const main = $('.pf-v6-c-page__main-container', win); main.style.position = 'relative';
  if (live()) main.insertAdjacentHTML('beforeend', S.saveKeyModal());
  await sleep(2600);
  $('.pf-v6-c-backdrop', win)?.remove();
}

const MAAS_ROLES = {
  dev: { name: 'Application developer', icon: 'Build', current: 'apikeys', screen: () => S.apiKeys(), scene: maasKey,
    can: ['See only the models your subscriptions allow.', 'Create an OpenAI-compatible key in seconds — shown once, revoked by you.', 'Follow your own token usage.'] },
  ai: { name: 'AI engineer', icon: 'ModelConnectionRocket', current: 'endpoints', screen: S.aiAssets,
    can: ['Publish a deployed model with one choice in the deploy wizard.', 'Govern embedding models and external providers like any other model.', 'Use the same endpoints from the Playground, AutoRAG and your code.'] },
  admin: { name: 'Platform admin', icon: 'Permissions', current: 'governance', screen: S.governance,
    can: ['Create subscriptions and authorization policies with token limits per group.', 'Bring external providers under the same keys, limits and audit.', 'Revoke keys in bulk, by user or by subscription.'] },
};

const TIERS = { free: { rpm: 5, label: 'Free', lat: 1.9 }, standard: { rpm: 60, label: 'Standard', lat: 0.9 }, premium: { rpm: 600, label: 'Premium', lat: 0.6 } };
const HOPS = [
  { id: 'app', t: 'Your app', s: 'API key' },
  { id: 'gw', t: 'MaaS gateway', s: 'One URL for all models' },
  { id: 'auth', t: 'Authorino', s: 'Key → subscription' },
  { id: 'limit', t: 'Limitador', s: 'Rate · tokens · tier' },
  { id: 'llmd', t: 'llm-d', s: 'Smart routing' },
  { id: 'model', t: 'Model', s: 'granite-3.3-8b' },
];

function flowSvg() {
  const W = 1040, H = 200, w = 148, h = 64, gap = (W - HOPS.length * w) / (HOPS.length - 1), y = 60;
  let s = '';
  HOPS.forEach((n, i) => {
    const x = i * (w + gap);
    if (i) s += `<path class="link" data-hop-link="${i}" d="${curve(x - gap, y + h / 2, x, y + h / 2)}"/>`;
    s += `<g class="node" data-hop="${n.id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/><text class="node__t" x="${x + w / 2}" y="${y + 28}" text-anchor="middle">${n.t}</text><text class="node__s" x="${x + w / 2}" y="${y + 46}" text-anchor="middle">${n.s}</text></g>`;
  });
  s += `<text class="node__s" data-verdict x="${W / 2}" y="${y + h + 50}" text-anchor="middle" style="font-size:14px"></text>`;
  return `<svg class="diagram" viewBox="0 0 ${W} ${H}" data-flow>${s}</svg>`;
}

const COMPS = ['aiHub', 'kserve', 'aigateway.modelsAsAService', 'aipipelines', 'trustyai', 'workbenches', 'mlflowoperator'];
export default {
  id: 'rhoai', label: 'OpenShift AI', title: 'Red Hat OpenShift AI', icon: 'AiExperience',
  render() {
    return html`
<section class="hero"><div class="wrap">
  <div class="hero__copy">
    <p class="eyebrow reveal">Red Hat OpenShift AI</p>
    <h1 class="h-hero reveal" style="--i:1">Your AI platform.<br><span class="grad">Every step, one place.</span></h1>
    <p class="lead reveal" style="--i:2">Find a model, deploy it, share it, build on it, measure it and automate it — on the hybrid cloud you already run, with only the features you choose.</p>
    <div class="cta reveal" style="--i:3"><a href="#journey">See how it works</a><a href="#maas">Models-as-a-Service</a><a href="#configure">Make it yours</a></div>
  </div>
  <div class="hero__visual reveal" style="--i:4">${consoleWindow({ nav: S.RHOAI_NAV, current: 'models', body: S.catalog(), id: 'hero-console', cls: 'console--tall' })}</div>
</div></section>

<section class="section" id="journey"><div class="wrap">
  <div class="center"><p class="eyebrow reveal">One path</p><h2 class="h1 reveal">From “which model?”<br>to production.</h2>
  <p class="lead reveal">Six steps that used to need six tools. Scroll, and watch the console do them.</p></div>
  <div class="scrolly" data-scrolly>
    <div class="scrolly__steps">${STEPS.map((s, i) => html`<div class="scrolly__step"><span class="scrolly__num">0${i + 1} · ${s.k}</span><h3>${s.t}</h3><p>${s.p}</p><div class="feat">${s.feat.map(([f, c]) => label(f, c ?? '', { compact: false }))}</div></div>`)}</div>
    <div class="scrolly__stage"><div><div class="progress">${STEPS.map(() => '<i></i>').join('')}</div>${consoleWindow({ nav: S.RHOAI_NAV, current: 'models', body: S.catalog(), id: 'journey-console' })}</div></div>
  </div>
</div></section>

<section class="section tile-bg"><div class="wrap center">
  <p class="eyebrow reveal">Made for every role</p><h2 class="h1 reveal">The same platform.<br>Your view of it.</h2>
  ${toggleGroup('data-persona-seg', Object.entries(PERSONAS).map(([k, p]) => [k, p.name, p.icon]), 'ds', 'reveal')}
  <div class="split reveal">
    <div data-persona-copy></div>
    <div>${consoleWindow({ nav: S.RHOAI_NAV, current: 'projects', body: S.workbenches(), id: 'persona-console', cls: 'console--short' })}</div>
  </div>
</div></section>

<section class="section stage" id="maas"><div class="wrap">
  <div class="center"><p class="eyebrow reveal">Models-as-a-Service, built in</p><h2 class="h1 reveal">Every model,<br><span class="grad">a product.</span></h2>
  <p class="lead reveal">Publish the models you run — and the ones you rent — behind one OpenAI-compatible API, with subscriptions, API keys, token limits and usage. Pick a tier and send requests: Authorino checks the key, Limitador applies the subscription's limits and llm-d picks the best replica. The user's own token never reaches the model.</p>
  ${toggleGroup('data-tier-seg', Object.entries(TIERS).map(([k, t]) => [k, t.label]), 'standard', 'reveal')}</div>
  <div class="reveal" style="margin-top:48px">${flowSvg()}</div>
  <div class="center reveal"><button class="pf-v6-c-button pf-m-primary pf-m-display-lg" data-send><span class="pf-v6-c-button__text">Send 10 requests</span></button></div>
  <div class="stats" style="margin-top:56px">
    <div class="stat"><div class="stat__v" data-ok>0</div><div class="stat__l">served</div></div>
    <div class="stat"><div class="stat__v" data-limited>0</div><div class="stat__l">held back by the tier's limit</div></div>
    <div class="stat"><div class="stat__v" data-lat>—</div><div class="stat__l">typical latency</div></div>
    <div class="stat"><div class="stat__v" data-rpm>60</div><div class="stat__l">requests per minute allowed</div></div>
  </div>
</div></section>

<section class="section"><div class="wrap center">
  <p class="eyebrow reveal">Governed self-service</p><h2 class="h1 reveal">GPUs are expensive.<br><span class="muted">Share them like it.</span></h2>
  <p class="lead reveal">Developers help themselves to endpoints, keys and usage, behind your company sign-in. Admins govern subscriptions, limits and providers from the same console — no tickets, no second product to run.</p>
  ${toggleGroup('data-role-seg', Object.entries(MAAS_ROLES).map(([k, r]) => [k, r.name, r.icon]), 'dev', 'reveal')}
  <div class="split reveal"><div data-role-copy></div><div data-role-window></div></div>
  <div class="bento" style="text-align:left">
    <div class="card card--4 reveal"><p class="card__k">One front door</p><h3 class="card__title">Your models and hosted ones, behind the same key.</h3><p class="card__text">An OpenAI-compatible endpoint for everything you publish — self-hosted on vLLM and llm-d, or external providers — with one set of rules.</p></div>
    <div class="card card--2 reveal" style="--i:1"><p class="card__k">Fair by design</p><p class="card__big">Tiers</p><p class="card__text">Rate limits and token budgets per subscription and group.</p></div>
    <div class="card card--3 reveal" style="--i:2"><p class="card__k">Know the cost</p><h3 class="card__title">Usage per key, model and team.</h3><p class="card__text">The data you need for chargeback and capacity planning.</p></div>
    <div class="card card--3 reveal" style="--i:3"><p class="card__k">Grows into AI Grid</p><h3 class="card__title">The same APIs, across many sites.</h3><p class="card__text">AI Grid builds on Models-as-a-Service to serve many organisations across clusters. <a href="#aigrid" data-go="aigrid">Explore AI Grid</a></p></div>
  </div>
</div></section>

<section class="section stage" id="configure"><div class="wrap">
  <div class="center"><p class="eyebrow reveal">Modular by design</p><h2 class="h1 reveal">Deploy only<br><span class="grad">what you need.</span></h2>
  <p class="lead reveal">Every feature is its own module, most with their own backend and their own pod. Switch features on and off; the Dashboard operator reconciles the cluster to match — nothing else runs, nothing else to patch.</p></div>
  <div class="config reveal">
    <div class="config__list">${MODS.map((m) => html`<div class="config__row"><label class="pf-v6-c-switch" for="mod-${m.id}"><input class="pf-v6-c-switch__input" type="checkbox" id="mod-${m.id}" data-mod="${m.id}" ${m.on ? 'checked' : ''}><span class="pf-v6-c-switch__toggle"></span><span class="pf-v6-c-switch__label"><span class="toggle__t">${m.name}</span><span class="toggle__d">${m.d}</span></span></label></div>`)}</div>
    <div class="cluster">
      <div class="cluster__head"><span>cluster · redhat-ods-applications</span><span data-reconcile>${label('Reconciled', 'green')}</span></div>
      <div class="cluster__cr" data-cr></div>
      <div class="pods" data-pods></div>
      <div class="cluster__foot"><div class="meter"><b data-m-mods>0</b><span>features enabled</span></div><div class="meter"><b data-m-pods>0</b><span>pods running</span></div><div class="meter"><b data-m-nav>0</b><span>components the operator manages</span></div></div>
    </div>
  </div>
  <p class="center muted reveal" style="margin-top:22px;font-size:13px">Simplified view of the DataScienceCluster the operator reconciles. Gates as in the operator: AutoRAG and AutoML need pipelines, EvalHub needs TrustyAI.</p>
</div></section>

<section class="section"><div class="wrap">
  <div class="center"><p class="eyebrow reveal">Ready for production</p><h2 class="h1 reveal">Secure by default.<br><span class="muted">Boring to upgrade.</span></h2></div>
  <div class="bento">
    <div class="card card--4 reveal"><p class="card__k">Ready for OpenShift 5</p><h3 class="card__title">Closed by default, open where it should be.</h3><p class="card__text">Every console module ships its own least-privilege network policy and follows the cluster's TLS profile, so the Dashboard is ready for the next OpenShift.</p></div>
    <div class="card card--2 reveal" style="--i:1"><p class="card__k">Least privilege</p><p class="card__big">1:1</p><p class="card__text">One pod, one service account, one role per feature.</p></div>
    <div class="card card--2 reveal" style="--i:2"><p class="card__k">Tested on every change</p><h3 class="card__title">Three layers before anything merges.</h3><p class="card__text">Integration, platform-contract conformance and a real-cluster install.</p></div>
    <div class="card card--2 reveal" style="--i:3"><p class="card__k">Isolation</p><h3 class="card__title">One feature fails. The rest keep working.</h3><p class="card__text">A failing module is marked Degraded; the console and every other module stay up.</p></div>
    <div class="card card--2 reveal" style="--i:4"><p class="card__k">Supply chain</p><h3 class="card__title">Small, distroless images.</h3><p class="card__text">Go backends in minimal images, scanned for vulnerabilities on every pull request.</p></div>
  </div>
  <div class="stats">
    <div class="stat reveal"><div class="stat__v">14</div><div class="stat__l">feature modules on one platform</div></div>
    <div class="stat reveal" style="--i:1"><div class="stat__v">3</div><div class="stat__l">capabilities GA in 3.6: Gen AI studio, AutoML, AutoRAG</div></div>
    <div class="stat reveal" style="--i:2"><div class="stat__v">3</div><div class="stat__l">products from one codebase</div></div>
    <div class="stat reveal" style="--i:3"><div class="stat__v">16</div><div class="stat__l">platform components you switch on or off</div></div>
  </div>
</div></section>

${platformSection('rhoai')}
${productsQuad('rhoai')}`;
  },

  mount(root) {
    const stop = [];
    // Journey: each step plays its scene in the sticky console
    const jw = $('#journey-console', root), bars = $$('.progress i', root), jp = Sc.player(jw);
    stop.push(mountScrolly($('[data-scrolly]', root), (i) => {
      bars.forEach((b, k) => b.classList.toggle('is-on', k <= i));
      jp.play(STEPS[i].scene);
    }), () => jp.stop());

    // Hero: the console plays the whole path on a loop, starting once visible
    const hw = $('#hero-console', root), hp = Sc.player(hw);
    if (!reduced()) {
      const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); hp.play((w, live) => Sc.loop(w, live, [Sc.find, Sc.deploy, Sc.build, Sc.evaluate])); } }, { threshold: .3 });
      io.observe(hw); stop.push(() => { io.disconnect(); hp.stop(); });
    }

    // Personas
    const pw = $('#persona-console', root), copy = $('[data-persona-copy]', root);
    const persona = (id) => {
      const p = PERSONAS[id];
      copy.innerHTML = html`<span class="quad__icon">${rhIcon(p.icon, { size: 26, color: '#ee0000' })}</span><h3 class="h2" style="margin-top:18px">${p.name}</h3>
        <ul class="can">${p.can.map((c) => `<li>${icon('check', { size: 20, color: '#3d7317', stroke: 2 })}<span>${c}</span></li>`)}</ul>`;
      go(pw, { current: p.current, body: p.screen() });
    };
    mountSeg($('[data-persona-seg]', root), persona); persona('ds');

    stop.push(mountMaas(root));
    stop.push(mountConfigurator(root));
    mountPlatform(root, 'rhoai');
    return () => stop.forEach((f) => f?.());
  },
};

function mountMaas(root) {
  let alive = true, tier = 'standard';
  const svg = $('[data-flow]', root), verdict = $('[data-verdict]', root);
  const counters = { ok: 0, limited: 0 };
  const set = (k, v) => { $(`[data-${k}]`, root).textContent = v; };
  mountSeg($('[data-tier-seg]', root), (v) => { tier = v; counters.ok = counters.limited = 0; set('ok', 0); set('limited', 0); set('lat', '—'); set('rpm', TIERS[v].rpm); verdict.textContent = ''; });

  const hop = (id, on) => $(`[data-hop="${id}"]`, svg)?.classList.toggle('is-hot', on);
  const one = async (n) => {
    const allowed = n < TIERS[tier].rpm;
    const links = $$('[data-hop-link]', svg);
    hop('app', true);
    for (let i = 0; i < links.length && alive; i++) {
      links[i].classList.add('is-hot'); hop(HOPS[i + 1].id, true);
      await travel(svg, links[i], { dur: 260 });
      links[i].classList.remove('is-hot');
      if (HOPS[i + 1].id === 'limit' && !allowed) {
        counters.limited++; set('limited', counters.limited);
        verdict.textContent = `429 · ${TIERS[tier].label} allows ${TIERS[tier].rpm} requests per minute — upgrade the subscription or wait`;
        verdict.style.fill = '#ff9f0a'; HOPS.forEach((h) => hop(h.id, false)); return;
      }
    }
    if (!alive) return;
    counters.ok++; set('ok', counters.ok); set('lat', `${TIERS[tier].lat} s`);
    verdict.textContent = `200 · answered by replica ${1 + (n % 3)} of granite-3.3-8b`; verdict.style.fill = '#7ee787';
    HOPS.forEach((h) => hop(h.id, false));
  };
  const btn = $('[data-send]', root);
  btn.addEventListener('click', async () => {
    btn.disabled = true; counters.ok = counters.limited = 0; set('ok', 0); set('limited', 0);
    for (let n = 0; n < 10 && alive; n++) { one(n); await sleep(220); }
    await sleep(1800); btn.disabled = false;
  });

  const copy = $('[data-role-copy]', root), slot = $('[data-role-window]', root);
  let rp = null;
  const role = (id) => {
    const r = MAAS_ROLES[id];
    copy.innerHTML = html`<span class="quad__icon">${rhIcon(r.icon, { size: 26, color: '#ee0000' })}</span><h3 class="h2" style="margin-top:18px">${r.name}</h3>
      <ul class="can">${r.can.map((c) => `<li>${icon('check', { size: 20, color: '#3d7317', stroke: 2 })}<span>${c}</span></li>`)}</ul>`;
    rp?.stop();
    slot.innerHTML = consoleWindow({ nav: S.RHOAI_NAV, current: r.current, body: r.screen(), cls: 'console--short' });
    rp = Sc.player($('.console', slot));
    if (r.scene) rp.play(r.scene);
  };
  mountSeg($('[data-role-seg]', root), role); role('dev');
  return () => { alive = false; rp?.stop(); };
}

function mountConfigurator(root) {
  const state = Object.fromEntries(MODS.map((m) => [m.id, m.on]));
  const cr = $('[data-cr]', root), pods = $('[data-pods]', root), rec = $('[data-reconcile]', root);
  let timer;
  const settle = (msg) => {
    rec.innerHTML = label(msg, 'orange');
    clearTimeout(timer);
    timer = setTimeout(() => { rec.innerHTML = label('Reconciled', 'green'); $$('.is-reconciling', pods).forEach((p) => { p.classList.remove('is-reconciling'); $('.pod__state', p).textContent = 'Running'; }); }, 1400);
  };
  const draw = (fresh = []) => {
    const on = MODS.filter((m) => state[m.id]);
    const need = new Set(on.flatMap((m) => m.comps));
    const comp = (c) => { const [k, sub] = c.split('.'); const v = need.has(c) ? '<span class="v">Managed</span>' : null;
      return sub ? (v ? `    <span class="k">${k}</span>:\n      <span class="k">${sub}</span>: ${v}` : `    <span class="off">${k}.${sub}: Removed</span>`)
        : (v ? `    <span class="k">${k}</span>: ${v}` : `    <span class="off">${k}: Removed</span>`); };
    cr.innerHTML = `<span class="k">apiVersion</span>: datasciencecluster.opendatahub.io/v3\n<span class="k">kind</span>: DataScienceCluster\n<span class="k">spec</span>:\n  <span class="k">components</span>:\n    <span class="k">dashboard</span>: <span class="v">Managed</span>\n` + COMPS.map(comp).join('\n');
    const withPod = on.filter((m) => m.pod !== false);
    pods.innerHTML = `<div class="pod pod--core"><b>Dashboard</b><span>shell · Core BFF</span><div class="pod__state">Running</div></div>`
      + withPod.map((m) => `<div class="pod ${fresh.includes(m.id) ? 'is-reconciling' : ''}"><b>${m.name}</b><span>own UI · own BFF</span><div class="pod__state">${fresh.includes(m.id) ? 'Reconciling' : 'Running'}</div></div>`).join('');
    $('[data-m-mods]', root).textContent = on.length;
    $('[data-m-pods]', root).textContent = withPod.length + 1;
    $('[data-m-nav]', root).textContent = need.size + 1;
    $$('[data-mod]', root).forEach((b) => { if (b.matches('input')) b.checked = state[b.dataset.mod]; });
  };
  $$('input[data-mod]', root).forEach((b) => b.addEventListener('change', () => {
    const id = b.dataset.mod, m = MODS.find((x) => x.id === id), fresh = [];
    state[id] = !state[id];
    if (state[id]) { fresh.push(id); (m.needs ?? []).forEach((n) => { if (!state[n]) { state[n] = true; fresh.push(n); } }); }
    else MODS.filter((x) => x.needs?.includes(id) && state[x.id]).forEach((x) => { state[x.id] = false; });
    draw(fresh); settle(state[id] ? 'Reconciling' : 'Removing');
  }));
  draw();
  return () => clearTimeout(timer);
}
