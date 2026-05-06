export type Status = "shipping" | "active" | "planned" | "horizon";

export type CaseStudy = {
  slug: string;
  industry: string;
  industryAccent: "primary" | "secondary";
  title: string;
  summary: string;
  featured?: boolean;
  visual:
    | "finance"
    | "factory"
    | "logistics"
    | "healthcare"
    | "city"
    | "datacenter"
    | "circuit"
    | "lab"
    | "studio";
  metrics: { value: string; label: string; tone?: "primary" | "secondary" }[];
  duration: string;
  team: string;
  context: string[];
  approachIntro: string;
  approach: { icon: string; title: string; body: string }[];
  results: { value: string; label: string; sub?: string }[];
  quote: { text: string; author: string; role: string };
  stack: string[];
  tags?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "neural-asset-management",
    industry: "FinTech",
    industryAccent: "primary",
    title: "Neural Asset Management for Global Liquidity Clusters",
    summary:
      "Implementation of an autonomous intelligence layer that synchronized cross-continental asset distributions in real-time, resulting in a 14% reduction in idle capital.",
    featured: true,
    visual: "finance",
    tags: ["FinTech", "AI Optimization"],
    metrics: [
      { value: "14.2%", label: "Capital Efficiency", tone: "primary" },
      { value: "2.4ms", label: "Execution Latency", tone: "primary" },
      { value: "$2.1B", label: "Assets Re-balanced Daily" },
    ],
    duration: "11 months · 3 phases",
    team: "Principal engineers, quant strategists, infra leads",
    context: [
      "A multinational liquidity management group was carrying upwards of nine figures in idle capital across 14 jurisdictions, each governed by a distinct regulatory clock.",
      "Existing rebalancing was nightly, batch-driven, and reactive — every regulatory shock or settlement delay produced cascading inefficiency the desk could not see until the next morning.",
      "The mandate: turn rebalancing into a continuous, regulator-aware process that treats latency as a constraint, not an excuse.",
    ],
    approachIntro:
      "We composed a three-tier intelligence layer that sits between the firm's settlement infrastructure and its trading desks. Every node is observable, every decision is auditable.",
    approach: [
      {
        icon: "memory",
        title: "Sub-cell prediction",
        body:
          "Per-jurisdiction reasoning cells continuously forecast settlement, regulatory and counterparty risk on a 90-second horizon.",
      },
      {
        icon: "hub",
        title: "Continuous routing",
        body:
          "A central optimizer rebalances across cells every 2.4ms, weighted by regulatory cost, FX drag and counterparty appetite.",
      },
      {
        icon: "verified",
        title: "Auditable trail",
        body:
          "Every routing decision is annotated with the inputs that produced it — surfaced as a calm, scrollable timeline for compliance and the desk.",
      },
    ],
    results: [
      { value: "14.2%", label: "Reduction in idle capital", sub: "vs. nightly batch baseline" },
      { value: "92%", label: "Of decisions desk-approved on first pass" },
      { value: "0", label: "Audit findings on first regulatory review" },
    ],
    quote: {
      text:
        "We thought we were buying a faster rebalancer. We bought back our weekends — the desk now spends time on edge cases, not on chasing the obvious.",
      author: "Marcus Aldred",
      role: "Head of Treasury, Aurelius Global",
    },
    stack: [
      "Rust runtime",
      "Distributed CRDT state",
      "Latency-budgeted inference",
      "OpenTelemetry",
      "Hardware-attested keys",
    ],
  },
  {
    slug: "predictive-maintenance-nodes",
    industry: "Aerospace",
    industryAccent: "secondary",
    title: "Predictive Maintenance Nodes for a Long-haul Fleet",
    summary:
      "Reducing grounding time by 22% through distributed sensor intelligence and shallow-depth predictive modeling on a 240-airframe fleet.",
    visual: "factory",
    tags: ["Aerospace", "IoT"],
    metrics: [
      { value: "22%", label: "Uptime Increase", tone: "primary" },
      { value: "240", label: "Airframes Instrumented" },
      { value: "9 mo", label: "From kick-off to fleet roll-out" },
    ],
    duration: "9 months · fleet-wide deployment",
    team: "IoT engineers, reliability specialists, FAA-liaison consultants",
    context: [
      "A long-haul carrier's maintenance operation was running on calendar-based intervals — components replaced because the schedule said so, not because the data did.",
      "The team suspected up to a quarter of unscheduled groundings could be predicted hours earlier with the telemetry already on the airframe — but no model lived close enough to the sensor.",
      "Constraint: any compute on the aircraft had to survive certification, run on hardware-attested edge nodes, and never compete with cabin systems for power.",
    ],
    approachIntro:
      "We pushed reasoning to the edge. Each airframe carries a small, certified inference node that watches telemetry continuously and only escalates anomalies that matter.",
    approach: [
      {
        icon: "sensors",
        title: "On-airframe edge inference",
        body:
          "A power-budgeted inference node correlates 1,400 telemetry streams in real-time without leaving the aircraft.",
      },
      {
        icon: "monitor_heart",
        title: "Drift-aware bench",
        body:
          "Models are continuously benched against in-fleet drift; ground crews see only signals the bench has validated.",
      },
      {
        icon: "support_agent",
        title: "Operator co-pilot",
        body:
          "Maintenance crews receive ranked, explanation-first alerts — no opaque scores, no false-alarm fatigue.",
      },
    ],
    results: [
      { value: "22%", label: "Reduction in grounding hours" },
      { value: "1,400", label: "Telemetry streams correlated per airframe" },
      { value: "37%", label: "Drop in unplanned component replacements" },
    ],
    quote: {
      text:
        "The crews stopped reading scores. They started reading reasons. That changed how the hangar operates more than any KPI dashboard ever did.",
      author: "Captain Laila Renault",
      role: "Director of Engineering, NorthArc Airlines",
    },
    stack: [
      "Hardware-attested edge nodes",
      "Power-budgeted inference",
      "Drift sentinel",
      "FAA-aligned audit trail",
      "Mesh telemetry sync",
    ],
  },
  {
    slug: "ethereal-supply-chain-mapping",
    industry: "Logistics",
    industryAccent: "primary",
    title: "Ethereal Supply Chain Mapping",
    summary:
      "Visualizing 400,000+ daily moving parts through a unified digital twin interface that calmed a previously chaotic global operations floor.",
    visual: "logistics",
    tags: ["Logistics", "Digital Twin"],
    metrics: [
      { value: "400k+", label: "Daily Tracked Movements", tone: "primary" },
      { value: "31%", label: "Faster Exception Triage" },
      { value: "12", label: "Data sources unified" },
    ],
    duration: "7 months · 2 phases",
    team: "Systems engineers, operational designers, data architects",
    context: [
      "The client orchestrates a six-continent logistics operation across road, rail and air. Their floor ran on twelve glass dashboards, each correct, none coherent.",
      "When an exception happened — and one happens roughly every 12 seconds — operators had to mentally compose state from those twelve sources before deciding anything.",
      "We were asked to design a single surface that operators could trust at a glance, without asking them to abandon the systems they already relied on.",
    ],
    approachIntro:
      "Rather than replace the twelve systems, we composed them into a calm digital twin — one canvas, one shared vocabulary, twelve invisible feeds.",
    approach: [
      {
        icon: "hub",
        title: "Unified twin",
        body:
          "A semantic layer normalizes the twelve operational systems into one queryable model — without forcing any of them to change.",
      },
      {
        icon: "psychology",
        title: "Cognitive-load metric",
        body:
          "We instrument operator saccades and dwell time, then iterate the surface against measurable cognitive cost — not on opinion.",
      },
      {
        icon: "auto_mode",
        title: "Quiet automation",
        body:
          "Ninety percent of exceptions auto-resolve below the operator's attention floor; the floor only ever sees what genuinely needs a human.",
      },
    ],
    results: [
      { value: "31%", label: "Faster exception triage" },
      { value: "−42%", label: "Operator-reported cognitive load" },
      { value: "0", label: "Dashboards retired forcibly" },
    ],
    quote: {
      text:
        "I used to spend the first hour of every shift assembling the picture. Now the picture is just there, and I spend that hour on the calls that actually matter.",
      author: "Imelda Park",
      role: "Operations Lead, Helix Freight",
    },
    stack: [
      "Semantic layer",
      "WebGL twin canvas",
      "Saccade-instrumented UX",
      "CRDT exception queue",
      "Streaming graph store",
    ],
  },
  {
    slug: "biometric-intelligence-hub",
    industry: "Healthcare",
    industryAccent: "primary",
    title: "Biometric Intelligence Hub",
    summary:
      "Securing and analyzing patient data flows with zero-latency encryption and 99.9% accuracy across a 14-hospital network.",
    visual: "healthcare",
    tags: ["Healthcare", "Privacy"],
    metrics: [
      { value: "99.9%", label: "Diagnostic Accuracy", tone: "primary" },
      { value: "14", label: "Hospitals on the Hub" },
      { value: "0ms", label: "Encryption Latency Tax" },
    ],
    duration: "13 months · regulatory & rollout phases",
    team: "Privacy engineers, clinical informaticists, security architects",
    context: [
      "A regional healthcare consortium needed to share biometric and longitudinal patient data across fourteen hospitals — without producing a single point of failure or compliance liability.",
      "Existing inter-hospital exchange relied on overnight bulk transfers with anonymization that compliance considered fragile and clinicians considered useless.",
      "The mandate was unusual: full clinical fidelity, no observable encryption tax, and a privacy posture defensible under three different national regulators.",
    ],
    approachIntro:
      "We built a hub that treats privacy as a substrate, not a checklist. Every byte that crosses a hospital boundary is authenticated, accounted for, and revocable.",
    approach: [
      {
        icon: "lock",
        title: "Substrate-level privacy",
        body:
          "End-to-end encryption with hardware-attested keys at every node — no plaintext ever touches the network.",
      },
      {
        icon: "biotech",
        title: "Federated reasoning",
        body:
          "Models train across hospitals without raw data leaving any of them; clinicians see results, regulators see proof.",
      },
      {
        icon: "balance",
        title: "Revocable participation",
        body:
          "Any hospital, patient cohort or jurisdiction can exit the hub mid-flight — provably, in minutes, without orphaning insights.",
      },
    ],
    results: [
      { value: "99.9%", label: "Diagnostic accuracy on shared cohorts" },
      { value: "0", label: "Privacy incidents in 14 months" },
      { value: "−63%", label: "Time to inter-hospital cohort study" },
    ],
    quote: {
      text:
        "The compliance team and the research team usually fight. Here they're reading the same report from the same screen. That's the genuinely new thing.",
      author: "Dr. Anouk Verbeek",
      role: "Chief Clinical Officer, Northstar Health Consortium",
    },
    stack: [
      "Hardware-attested HSMs",
      "Federated learning",
      "Substrate-level E2EE",
      "Multi-jurisdiction audit",
      "Revocable consent ledger",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getRelatedCaseStudies(slug: string, count = 2) {
  return caseStudies.filter((c) => c.slug !== slug).slice(0, count);
}
