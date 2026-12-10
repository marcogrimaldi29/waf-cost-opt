---
layout: default
title: "01 — Cost Optimization Deep Dive"
nav_order: 3
description: "Cost Optimization pillar deep dive — how the pillar relates to CAF and FinOps, design principles, the CO:01–CO:14 checklist, tradeoffs with other pillars, the five-level maturity model, and design patterns."
permalink: /01-cost-optimization-deep-dive/
mermaid: true
---

# 📐 01 — Cost Optimization Deep Dive
{: .no_toc }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }

<details open markdown="block">
  <summary>📑 Table of Contents</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## What Is Cost Optimization?

Cost Optimization is the pillar of the Azure Well-Architected Framework focused on **maximising the return on investment (ROI)** of your Azure spend. It is not about spending less — it is about spending effectively.

A cost-optimised workload balances actual costs against the business value it delivers, ensuring that every euro/dollar spent contributes to functional and nonfunctional requirements. A cost-optimised workload **isn't necessarily a low-cost workload** — tactical cost cutting only helps in the short term, whereas long-term financial responsibility needs a strategy with prioritisation, continuous monitoring, and repeatable processes.

> **Official documentation:** [Cost Optimization pillar](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/)

---

## Where the Pillar Fits: CAF, WAF and FinOps

Cost conversations happen at two levels: the **organisation** (budgets, policies, billing, cost allocation across many workloads) and the **workload** (how one solution is designed and run). Microsoft covers these with two complementary frameworks, and the FinOps Framework provides the operating practice that connects them.

| Framework | Level | Cost focus | Typical owner |
|-----------|-------|-----------|---------------|
| **[Cloud Adoption Framework (CAF)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/overview)** | Organisation / portfolio | Adoption strategy, FinOps responsibilities, cost governance policies, budgets and cost allocation across workloads | Business and technology leaders, cloud governance and platform teams |
| **[Well-Architected Framework (WAF)](https://learn.microsoft.com/en-us/azure/well-architected/)** — Cost Optimization pillar | Workload | Design principles, CO:01–CO:14 checklist, tradeoffs, maturity model, patterns | Workload team (architects, developers, operators, product owner) |
| **[FinOps Framework](https://learn.microsoft.com/en-us/cloud-computing/finops/)** | Cross-team practice | Principles, phases, domains and capabilities for financial accountability | FinOps practitioners with finance, engineering and business stakeholders |

> WAF itself states that if you need guidance for improving a **portfolio of workloads through centralised controls**, you should refer to CAF. WAF applies the pillar to each workload, within the guardrails the organisation sets.

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: How CAF, WAF and FinOps fit together
    accDescr: The organisation, run under CAF, oversees the platform landing zone and workload landing zones. The workload, where the WAF Cost Optimization pillar applies, gets guardrails and shared services from the platform landing zone. The FinOps practice sends accountability and cost data to the organisation and optimisation feedback to the workload.
    ORG["🏢 Organisation\n(CAF: Strategy, Planning,\nGovernance, Security, Management)"]
    ORG --> PLZ["🧱 Platform landing zone\n(shared services, central policy,\nbudgets & cost allocation)"]
    ORG --> WLZ["📦 Workload landing zones\n(subscriptions per workload\nand environment)"]
    WLZ --> WL["🎯 Workload\n(WAF Cost Optimization pillar)"]
    PLZ -.->|"guardrails &\nshared services"| WL
    FO["📘 FinOps practice\n(Inform · Optimize · Operate)"]
    FO -.->|"accountability &\ncost data"| ORG
    FO -.->|"optimisation\nfeedback"| WL
    style WL fill:#196f3d,color:#fff,stroke:#27ae60
    style ORG fill:#1e8449,color:#fff,stroke:#27ae60
```

### Cost Touchpoints in CAF

CAF's foundation is organised into **Strategy, Planning, Architecture (Ready), Governance, Security, and Management**. The cost-relevant guidance sits mainly in three of them:

| CAF area | What it covers for cost | Link |
|----------|------------------------|------|
| **Planning** | Establish ongoing FinOps practices: regular **financial reviews** of actuals vs forecasts, continuous **cost optimisation** focused on business value, and **financial accountability** with an owner for each area of consumption. Start with **showback** and introduce chargeback once costs can be reliably attributed. | [Planning for Azure adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/azure-adoption-planning) |
| **Governance** | A continuous cycle — build a governance team, then **assess risks → document policies → enforce → monitor**. Cost management is one of the policy categories; example policies include **CM01** (workload teams set budget alerts at resource group level) and **CM02** (Azure Advisor cost recommendations are reviewed). Use a **monitor-first** approach before blocking. | [CAF Govern](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/) |
| **Management** | Splits cost responsibilities between central (platform) teams and workload teams — see the table below. | [Ready your Azure cloud operations](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/manage/ready-cloud-operations) |

**Who does what (CAF Management):**

| Central (platform) team | Workload team |
|------------------------|---------------|
| Allocate global or subscription-level cloud budgets | Cost-optimise the workload design (WAF Cost Optimization pillar) |
| Monitor organisation-wide cloud spend and create cost reports | Respect budget constraints |
| Allocate costs to business units or products (tags, cost allocation models) | Apply the agreed tagging and allocation conventions to workload resources |

{: .note }
> **Terminology update (October 2026):** CAF renamed **application landing zones** to **workload landing zones**, and dropped the separate data and data-management landing zone categories. Azure landing zones now distinguish **platform resources** (platform landing zone) from **workload resources** (one or more workload landing zones). Some WAF and older CAF pages still use the previous term. See [What's new in CAF](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/whats-new).

### CSA Tips: Framing the Conversation

- **Identify the audience first** — portfolio-level questions (budgets across business units, chargeback, enterprise policy) belong to CAF; design questions about one solution belong to WAF
- **Find out which guardrails already exist** — workload teams inherit policies, budgets, and allowed SKUs from the platform; WAF recommendations must work within them ([shared responsibility model](https://learn.microsoft.com/en-us/azure/well-architected/workloads#shared-responsibility-model))
- **Use FinOps as the bridge** — FinOps practices connect finance, the platform team, and workload teams so that cost data and decisions flow both ways

---

## The Five Design Principles

The Cost Optimization pillar is built on five design principles. These guide architectural decisions and serve as the foundation for the checklist recommendations.

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: The five Cost Optimization design principles
    accDescr: Develop cost-management discipline, design with a cost-efficiency mindset, design for usage optimization, design for rate optimization, and monitor and optimize over time.
    CO["💰 Cost Optimization\nDesign Principles"]
    CO --> P1["🏛️ Develop Cost-Management\nDiscipline"]
    CO --> P2["🎯 Design with a\nCost-Efficiency Mindset"]
    CO --> P3["📊 Design for\nUsage Optimization"]
    CO --> P4["💵 Design for\nRate Optimization"]
    CO --> P5["🔄 Monitor and\nOptimize Over Time"]
    style CO fill:#196f3d,color:#fff,stroke:#27ae60
```

> **Official documentation:** [Cost Optimization design principles](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/principles)

### 1. Develop Cost-Management Discipline

Build a team culture with awareness of budget, expenses, reporting, and cost tracking — aligned with your organisation's FinOps practices.

| Approach | Benefit |
|----------|---------|
| Develop a cost model | Segment expenses and forecast total cost of ownership (TCO) — a prerequisite for financial tracking |
| Establish a flexible but governed accountability model | Drive clarity on who owns what spend — enforce functional expectations per role and report transparently |
| Estimate realistic budgets | Set financial boundaries covering non-negotiable requirements, personnel, processes, and anticipated growth |
| For SLA-governed workloads, decide whether to budget for potential penalties or for implementation effort | A well-implemented solution avoids penalties; a customer-compensation budget is a pragmatic hedge — agree it with the product owner |
| Plan for training, hiring, and skills-augmentation costs | Complement existing skills and build capacity as the workload matures |
| Communicate cost implications of design changes | Enable practical budget adjustments based on production feedback |

### 2. Design with a Cost-Efficiency Mindset

Spend only on what you need to achieve the highest return on your investments.

| Approach | Benefit |
|----------|---------|
| Establish a cost baseline with projected growth | Forecast expenses, pinpoint key cost drivers, reveal hidden costs, and avoid designing beyond planned growth |
| Design and enforce cost guardrails | Keep resources within upper and lower limits — only budgeted quantities get provisioned |
| Treat SDLC environments differently and deploy the right number of them | Not every environment needs to simulate production — vary features, SKUs, instance counts, and logging; create preproduction on demand and remove it when no longer needed |

### 3. Design for Usage Optimization

Maximise the use of resources and operations — apply them to negotiated requirements.

| Approach | Benefit |
|----------|---------|
| Use full capabilities of selected SKUs | Maximise what you paid for; avoid SKUs with features you don't need |
| Evaluate dynamic scaling opportunities | Keep a minimum baseline and expand only when required — align cost to actual usage |
| Prefer active-active over active-passive where you already pay for the resources | Use idle DR resources productively for load levelling or scale bursting |
| Prioritise commitment-based resources for new features, extra environments, or nonfunctional requirements | Committed plans significantly reduce the cost of new functionality |
| Make the most of your support plan, and keep an allowance for training | Use support for production problems and proactive reviews — get your money's worth |

### 4. Design for Rate Optimization

Increase efficiency without redesigning, renegotiating, or sacrificing requirements.

| Approach | Benefit |
|----------|---------|
| Prepurchase resources with stable/predictable usage, and keep your licensing team informed | Discounted rates for long-term commitments (Reservations, Savings Plans); usage forecasts help right-size commitments and can influence your organisation's price sheet |
| Explore alternatives that reduce licensing costs | Azure Hybrid Benefit, Dev/Test pricing, license portability |
| Use consumption-based pricing when more cost-effective | Pay-as-you-go may beat a partially utilised prepaid option |
| Use fixed-price billing when utilisation is high and predictable | Fixed-price is usually cheaper at high, consistent utilisation and often supports more features |
| Co-locate usage with other workloads | Shared resources reduce cost per unit and management overhead |
| Deploy to lower-cost regions where feasible | Use premium regions only where necessary — evaluate each environment individually, especially preproduction |
| Prefer services that support higher density | Higher density means fewer resources needed — mind the security-boundary tradeoffs |

### 5. Monitor and Optimize Over Time

Continuously right-size investment as your workload evolves.

| Approach | Benefit |
|----------|---------|
| Build expense capture and classification capabilities | Calculate costs from technical and business perspectives at different billing boundaries; drive showback and chargeback |
| Implement cost alerts at budget thresholds — and review them regularly | Proactive notifications prevent overruns; alerts stay aligned with evolving usage |
| Continuously evaluate architecture decisions around cost, operations, and paid support | Regular reviews of metrics, billing reports, and feature usage lead to fine-tuning, including right-sizing the support contract |
| Decommission underutilised, unused, or obsolete resources, and regularly delete unnecessary data | Reduce waste and free up funds for higher-value investments |

---

## The Cost Optimization Checklist (CO:01–CO:14)

The checklist translates design principles into **actionable recommendations**. Each item links to a detailed architecture-strategy guide. Microsoft groups the guides into three areas: **set, measure, and protect financial targets**, **take cost optimization actions**, and **optimize**.

| Code | Recommendation | Area |
|------|---------------|------|
| **[CO:01](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/create-culture-financial-responsibility)** | Create a culture of financial responsibility — regular training, creativity and spending accountability, tooling, automation | Set, measure & protect financial targets |
| **[CO:02](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/cost-model)** | Create and maintain a cost model — initial cost, run rates, ongoing costs; negotiate a budget with a buffer for unplanned spending | Set, measure & protect financial targets |
| **[CO:03](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/collect-review-cost-data)** | Collect and review cost data — daily costs, incurred (metered) and amortised costs, trends, forecasts, stakeholder reviews; automate alerts at key thresholds and anomaly detection against trend baselines | Set, measure & protect financial targets |
| **[CO:04](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/set-spending-guardrails)** | Set spending guardrails — release gates, governance policies, resource limits, access controls; prioritise platform automation over manual processes | Set, measure & protect financial targets |
| **[CO:05](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/get-best-rates)** | Get the best rates from providers — regional pricing, tiers, consumption vs commitment models, license portability, corporate purchasing plans, price sheets; review savings regularly | Take cost optimization actions |
| **[CO:06](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/align-usage-to-billing-increments)** | Align usage to billing increments — understand meters, modify the service or usage to match billing units; validate with a proof of concept for major cost drivers | Take cost optimization actions |
| **[CO:07](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-component-costs)** | Optimise component costs — regularly remove or optimise legacy, unneeded, and underutilised application features, platform features, and resources | Take cost optimization actions |
| **[CO:08](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-environment-costs)** | Optimise environment costs — prioritise spend across preproduction, production, operations, and DR; consider availability, licensing, operating hours, and security; nonproduction should emulate production with strategic tradeoffs | Optimize |
| **[CO:09](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-flow-costs)** | Optimise flow costs — align the cost of each flow with its priority; expect strategic compromises | Optimize |
| **[CO:10](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-data-costs)** | Optimise data costs — tiering, retention, volume, replication, backups, file formats, storage solutions | Optimize |
| **[CO:11](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-code-costs)** | Optimise code costs — meet requirements with fewer or cheaper resources | Optimize |
| **[CO:12](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-scaling-costs)** | Optimise scaling costs — evaluate alternative scaling within scale units, align with the cost model, control demand and supply | Optimize |
| **[CO:13](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/optimize-personnel-time)** | Optimise personnel time — align time spent with task priority; minimise noise, reduce build times, high-fidelity debugging, production mocking | Optimize |
| **[CO:14](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/consolidation)** | Consolidate resources and responsibility — increase density within the workload; use existing centralised resources and services outside it | Take cost optimization actions |

> **Full checklist with links:** [Design review checklist for Cost Optimization](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/checklist)

---

## Checklist Areas Mapped

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: The Cost Optimization checklist grouped by area
    accDescr: Set, measure and protect financial targets covers CO 01 to CO 04. Take cost optimization actions covers CO 05, CO 06, CO 07 and CO 14. Optimize covers CO 08 to CO 13.
    CL["📋 Cost Optimization\nChecklist"]

    subgraph FT["Set, Measure & Protect Financial Targets"]
        CO01["CO:01 — Financial\nresponsibility culture"]
        CO02["CO:02 — Cost model"]
        CO03["CO:03 — Collect &\nreview cost data"]
        CO04["CO:04 — Spending\nguardrails"]
    end

    subgraph AO["Take Cost Optimization Actions"]
        CO05["CO:05 — Best rates"]
        CO06["CO:06 — Billing\nincrements"]
        CO07["CO:07 — Component\ncosts"]
        CO14["CO:14 — Consolidation"]
    end

    subgraph OPT["Optimize"]
        CO08["CO:08 — Environment\ncosts"]
        CO09["CO:09 — Flow costs"]
        CO10["CO:10 — Data costs"]
        CO11["CO:11 — Code costs"]
        CO12["CO:12 — Scaling costs"]
        CO13["CO:13 — Personnel time"]
    end

    CL --> FT
    CL --> AO
    CL --> OPT

    style CL fill:#196f3d,color:#fff,stroke:#27ae60
```

---

## Tradeoffs with Other Pillars

Cost Optimization decisions frequently create tension with other pillars — although it often **improves** Performance Efficiency, since both pillars aim to maximise the value of a workload's resources. Choices that focus only on minimising spend can undermine business goals and reputation, so understanding and documenting these tradeoffs is essential for CSA conversations.

> **Official documentation:** [Cost Optimization tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/tradeoffs)

### Cost vs. Reliability

Weigh the cost of a disruption against the cost of preventing or recovering from it. Consider strategic divestment in reliability only when reliability efforts cost more than the disruption (including compliance and reputation).

| Risk | Example |
|------|---------|
| Reduced resiliency | Under-provisioning or over-constraining scaling, consolidating resources (higher density), removing message buses, reduced redundancy, budget SKUs that cap the achievable SLO, hard spending limits that block legitimate scaling, no reliability testing |
| Limited recovery | Less DR testing and drilling, fewer backups, cheaper support contracts with slower response |
| Increased complexity | Cost patterns that add components (CDN, edge/client offloading), event-based scaling that is harder to tune than resource-based scaling, data lifecycle actions, multi-region deployments that complicate management, networking, and monitoring |

### Cost vs. Security

Don't compromise on security below the point of responsible, agreed-upon risk mitigation.

| Risk | Example |
|------|---------|
| Reduced controls | Simplifying auth (pre-shared keys vs. OAuth, coarse RBAC), removing encryption, cutting security scanning or testing, less frequent patching, removing network controls such as firewalls |
| Increased surface area | Static Content Hosting (new CDN), Valet Key, or Queue-Based Load Levelling introduce components to secure |
| Removed segmentation | Multi-tenancy and co-location ease lateral movement, share identities, broaden network rules, and extend compliance scope |

### Cost vs. Operational Excellence

| Risk | Example |
|------|---------|
| Compromised SDLC | Reducing test coverage, deferring tech debt, cutting documentation or training, removing automation tooling, reducing planning, skipping retrospectives and post-incident reviews |
| Reduced observability | Cutting log and metric volume, not monitoring components added by cost patterns, under-investing in dashboards and tooling |
| Deferred maintenance | Letting vendor maintenance contracts expire, increasing patching intervals |

### Cost vs. Performance Efficiency

| Risk | Example |
|------|---------|
| Under-provisioned or under-scaled resources | Downsizing resources, limiting or delaying scaling to cap costs, aggressive scale-down that leaves no headroom or causes flapping |
| Lack of optimisation over time | Not developing performance expertise, removing performance testing or monitoring tools, neglecting data stores prone to degradation |

---

## The Maturity Model

The Cost Optimization pillar includes a **five-level maturity model** that takes a workload team from basic cost awareness to optimisation at scale. Each level has a goal and a set of key strategies; each also highlights tradeoffs and risks to manage as you progress.

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart LR
    accTitle: The five levels of the Cost Optimization maturity model
    accDescr: Level 1 cost ownership, level 2 spend visibility, level 3 signal integration, level 4 production insights and level 5 optimize at scale, in sequence.
    L1["1️⃣ Cost\nownership"] --> L2["2️⃣ Spend\nvisibility"] --> L3["3️⃣ Signal\nintegration"] --> L4["4️⃣ Production\ninsights"] --> L5["5️⃣ Optimize\nat scale"]
    style L5 fill:#196f3d,color:#fff,stroke:#27ae60
```

| Level | Goal | Key strategies (examples) |
|-------|------|---------------------------|
| **Level 1 — Cost ownership** | Establish team accountability and foundational processes for managing workload costs throughout its lifecycle | Share budget and spending with the whole team and leadership; gather invoiced and metered cost data; determine cost drivers; decide build vs. buy; invest in skills |
| **Level 2 — Spend visibility** | Create systematic cost analysis and reporting to understand spending patterns | Develop a baseline cost model; build cost reports and alerts; assign accountability; evaluate optimisation opportunities (billing models, consumption vs. commitment); decide on an initial scaling strategy |
| **Level 3 — Signal integration** | Incorporate user feedback and operational signals to refine cost optimisation | Invest in critical flows and simplify others; enforce guardrails with budget, anomaly, and commitment-utilisation alerts; optimise resource usage, licences, autoscaling, data estate, and code |
| **Level 4 — Production insights** | Drive targeted cost optimisations by using operational data from production | Refine the cost model from production learnings; increase resource density; evaluate feature value; regulate demand instead of adding capacity; appoint a cost directly responsible individual (DRI) |
| **Level 5 — Optimize at scale** | Transform cost optimisation into a competitive advantage through continuous innovation | Enforce spending guardrails as release gates in CI/CD; invest in knowledge building; optimise HA/DR costs after real drills; refine or rearchitect the workload design; evolve team operations and unit costs |

> **Full maturity model:** [Cost Optimization maturity model](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/maturity-model)

Every WAF pillar uses the same five-level structure, with common themes: **1** establish a solid foundation on Azure → **2** build workload assets → **3** be production-ready → **4** learn from production → **5** future-proof with agility. See [Adopt a maturity model](https://learn.microsoft.com/en-us/azure/well-architected/what-is-well-architected-framework#adopt-a-maturity-model).

### CSA Tips: Using the Maturity Model

- **Assess where the workload is today** — use the key strategies of each level as a checklist; a workload can have strategies completed across several levels
- **Match the level to the workload's lifecycle** — Levels 1–3 lead up to a production launch; Levels 4–5 assume the workload has run in production long enough to learn from it
- **Set realistic next-level targets** — complete the foundations (ownership, visibility) before attempting production-driven refinements
- **Use the model to structure follow-up engagements** — each level becomes a milestone, with its tradeoffs and risks made explicit to stakeholders

---

## Cost Optimization Design Patterns

Microsoft documents a set of **cloud design patterns** that support cost optimisation — by enabling favourable billing models, reducing overprovisioning, changing scaling dimensions, and maximising value during migrations.

| Pattern | How it helps cost |
|---------|-------------------|
| **[Claim Check](https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check)** | Keeps large payloads out of messages — smaller messages may allow a cheaper messaging tier |
| **[Competing Consumers](https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers)** | Scales consumers on queue depth (down to zero) and caps the maximum number of concurrent instances |
| **[Compute Resource Consolidation](https://learn.microsoft.com/en-us/azure/architecture/patterns/compute-resource-consolidation)** | Increases density by running multiple components or workloads on shared compute |
| **[Gateway Offloading](https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading)** | Moves per-node processing (TLS, auth) into a central gateway, which is often cheaper |
| **[Messaging Bridge](https://learn.microsoft.com/en-us/azure/architecture/patterns/messaging-bridge)** | Extends the life of existing messaging systems while interoperating with new ones |
| **[Publisher/Subscriber](https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber)** | Enables event-driven designs that pair well with consumption-based billing |
| **[Queue-Based Load Leveling](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling)** | Buffers peaks in a queue so you don't overprovision for peak load |
| **[Sharding](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding)** | Uses several cheaper compute or storage instances instead of one expensive instance |
| **[Static Content Hosting](https://learn.microsoft.com/en-us/azure/architecture/patterns/static-content-hosting)** | Serves static assets from a purpose-built host instead of more expensive application compute |
| **[Strangler Fig](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig)** | Modernises incrementally, maximising existing investments and doing high-ROI replacements first |
| **[Throttling](https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling)** | Puts clear upper bounds on utilisation that inform cost models and resource sizing |
| **[Valet Key](https://learn.microsoft.com/en-us/azure/architecture/patterns/valet-key)** | Lets clients access storage directly, removing proxy compute from the request path |

> **Full pattern list:** [Cost Optimization design patterns](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/design-patterns)

---

## Cost Optimization and Sustainability

WAF's [sustainable workloads guidance](https://learn.microsoft.com/en-us/azure/well-architected/sustainability/) notes that sustainability **strongly overlaps** with Cost Optimization: right-sizing, effective autoscaling, and removing idle or redundant resources reduce both spend and carbon emissions. The overlap isn't complete — a workload can be cheap to run yet environmentally inefficient (for example, excessive telemetry or unnecessary data movement) — so treat sustainability as an additional lens on cost reviews rather than a by-product of them.

---

## Key Takeaways for CSA Conversations

1. **Cost Optimization is not about cutting costs** — it's about maximising ROI while meeting requirements
2. **Know which framework you're in** — CAF for organisation-wide cost governance and FinOps responsibilities, WAF for workload design, FinOps to connect the two
3. **Every cost decision has tradeoffs** — document them explicitly with the customer
4. **The checklist (CO:01–CO:14) provides structure** — use it to guide systematic reviews
5. **Maturity takes time** — move from cost ownership and spend visibility to production insights and optimisation at scale, one level at a time
6. **Rate optimisation is often the quickest win** — Reservations, Savings Plans, and AHB can deliver savings without architectural changes, once usage has been right-sized

---

[← Previous: WAF Overview](/waf-cost-opt/00-waf-overview/){: .btn .btn-outline .fs-5 .mr-2 }
[Next → 02 — Savings Opportunities](/waf-cost-opt/02-savings-opportunities/){: .btn .btn-primary .fs-5 }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }
