---
layout: default
title: "05 — FinOps Appendix"
nav_order: 7
description: "FinOps Framework overview — principles, phases, domains and capabilities, scopes, and per-capability maturity — plus a glossary of financial and cloud cost terminology and key acronyms for CSA conversations around WAF Cost Optimization."
permalink: /05-appendix-finops/
mermaid: true
---

# 📘 05 — FinOps Appendix
{: .no_toc }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }

<details open markdown="block">
  <summary>📑 Table of Contents</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## What Is FinOps?

**FinOps** — a blend of *Finance* and *DevOps* — is an operational framework and cultural practice that **maximises the business value of technology**, enables timely data-driven decision making, and creates financial accountability through collaboration between engineering, finance, and business teams.

FinOps is **not a cost-cutting exercise** — it is about maximising the business value derived from every unit of technology spend. The FinOps Framework now extends beyond public cloud to SaaS, data centres, data cloud platforms, and AI.

> **[FinOps Foundation](https://www.finops.org/)** (part of The Linux Foundation) · **[Microsoft FinOps documentation](https://learn.microsoft.com/en-us/cloud-computing/finops/)**

---

## FinOps Principles

The FinOps Foundation defines six core principles (in no particular order):

| Principle | Description |
|-----------|-------------|
| **Teams need to collaborate** | Finance, engineering, product, and business teams work together in near real time on technology cost decisions |
| **Business value drives technology decisions** | Decisions are based on business value (e.g. unit economics), not just cost reduction |
| **Everyone takes ownership for their technology usage** | Individual engineers and teams are accountable for their usage and cost, from design onwards |
| **FinOps data should be accessible, timely, and accurate** | Cost data must be available quickly, at the right level of detail, and trustworthy for each stakeholder |
| **FinOps should be enabled centrally** | A central FinOps function (or Cloud Centre of Excellence) drives best practices, shared tooling, and rate optimisation |
| **Take advantage of the variable cost model of the cloud** | Cloud's pay-as-you-go nature is a feature, not a bug — use it strategically |

> **Source:** [FinOps principles](https://www.finops.org/framework/principles/)

---

## The FinOps Lifecycle

FinOps operates as a continuous, iterative cycle of three phases:

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart LR
    accTitle: The FinOps lifecycle
    accDescr: Inform, covering visibility, allocation and planning, leads to Optimize, covering rates and usage, then to Operate, covering governance and process, and back to Inform.
    INFORM["📊 Inform\n(Visibility, Allocation\n& Planning)"]
    OPTIMIZE["🔄 Optimize\n(Rates &\nUsage)"]
    OPERATE["⚙️ Operate\n(Governance &\nProcess)"]

    INFORM --> OPTIMIZE --> OPERATE --> INFORM

    style INFORM fill:#196f3d,color:#fff,stroke:#27ae60
    style OPTIMIZE fill:#1e8449,color:#fff,stroke:#27ae60
    style OPERATE fill:#145a32,color:#fff,stroke:#1e8449
```

### Inform

| Activity | Description |
|----------|-------------|
| **Cost visibility** | Make technology spending transparent to all stakeholders |
| **Cost allocation** | Attribute costs to teams, projects, and workloads via tagging and hierarchy |
| **Showback / Chargeback** | Share cost information (showback) or charge back to business units (chargeback) |
| **Budgets and forecasts** | Plan, estimate, and forecast spend; set and track financial targets |
| **Benchmarking and unit economics** | Compare unit costs across teams and over time |
| **Anomaly detection** | Identify unexpected spending patterns early |

### Optimize

| Activity | Description |
|----------|-------------|
| **Right-sizing** | Match resource capacity to actual demand |
| **Rate optimization** | Use Reservations, Savings Plans, AHB, Spot VMs |
| **Waste elimination** | Remove orphaned resources, unattached disks, idle load balancers |
| **Architecture optimization** | Redesign for cost efficiency (serverless, containers, managed services) |
| **Licence optimization** | Consolidate and right-size software licences |

### Operate

| Activity | Description |
|----------|-------------|
| **Policy enforcement** | Use Azure Policy, RBAC, and automation to enforce guardrails |
| **Continuous improvement** | Regular cost reviews, retrospectives, and process refinement |
| **Training and enablement** | Upskill teams on cost-aware engineering |
| **KPI tracking** | Monitor FinOps KPIs (unit economics, commitment coverage and utilisation) |

---

## Domains and Capabilities

The FinOps Framework groups its work into **4 domains** and **22 capabilities**. Capabilities are what you implement; phases describe how you iterate on them.

| Domain | Capabilities |
|--------|-------------|
| **Understand Usage & Cost** | Data Ingestion · Allocation · Reporting & Analytics · Anomaly Management |
| **Quantify Business Value** | Planning & Estimating · Forecasting · Budgeting · KPIs & Benchmarking · Unit Economics |
| **Optimize Usage & Cost** | Architecting & Workload Placement · Rate Optimization · Usage Optimization · Sustainability · Licensing & SaaS |
| **Manage the FinOps Practice** | FinOps Practice Operations · Governance, Policy & Risk · FinOps Assessment · Automation, Tools & Services · FinOps Education & Enablement · Invoicing & Chargeback · Intersecting Disciplines · Executive Strategy Alignment |

> **Source:** [FinOps Framework domains](https://www.finops.org/framework/domains/). Microsoft's [FinOps Framework guidance](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/finops-framework) explains how to implement each capability in the Microsoft Cloud (some capability names there may lag the latest framework release).

### Scopes

A **FinOps scope** is a defined segment of technology spending, aligned to business constructs such as a product, cost centre, or environment, that guides how FinOps is applied. Scopes span the framework's **technology categories**:

| Technology category | Examples |
|---------------------|----------|
| **Public Cloud** | Azure, other hyperscalers |
| **SaaS** | Software-as-a-Service subscriptions and licences |
| **Data Center** | On-premises and colocation infrastructure |
| **Data Cloud Platforms** | Cloud data and analytics platforms |
| **AI** | AI services, models, and GPU capacity |

---

## FinOps and WAF Cost Optimization

FinOps and the WAF Cost Optimization pillar are **complementary frameworks** — FinOps provides the organisational and cultural practice, while WAF provides the workload architecture guidance. The Cloud Adoption Framework connects them at organisation level (see [Where the pillar fits](/waf-cost-opt/01-cost-optimization-deep-dive/#where-the-pillar-fits-caf-waf-and-finops)).

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: How FinOps supports WAF Cost Optimization
    accDescr: FinOps culture and accountability enables the WAF design principles, its processes and governance support the checklist, and its data and reporting feed the Azure tools and services.
    FO["📘 FinOps\n(Organisational Practice)"]
    WAF["🏗️ WAF Cost Optimization\n(Architecture Guidance)"]

    FO --> CULT["🏛️ Culture &\nAccountability"]
    FO --> PROC["⚙️ Processes &\nGovernance"]
    FO --> DATA["📊 Data &\nReporting"]

    WAF --> PRIN["📐 Design\nPrinciples"]
    WAF --> CL["📋 Checklist\n(CO:01–CO:14)"]
    WAF --> TOOL["🔧 Azure Tools\n& Services"]

    CULT -.->|"Enables"| PRIN
    PROC -.->|"Supports"| CL
    DATA -.->|"Feeds"| TOOL

    style FO fill:#196f3d,color:#fff,stroke:#27ae60
    style WAF fill:#1e8449,color:#fff,stroke:#27ae60
```

| FinOps Domain | WAF Checklist Items |
|:-------------:|:-------------------:|
| **Understand Usage & Cost** | CO:03 (Collect and review cost data) |
| **Quantify Business Value** | CO:02 (Cost model) |
| **Optimize Usage & Cost** | CO:05 (Best rates), CO:06 (Billing increments), CO:07 (Component costs), CO:08–CO:12 (Environment/flow/data/code/scaling), CO:14 (Consolidation) |
| **Manage the FinOps Practice** | CO:01 (Financial responsibility), CO:04 (Guardrails), CO:13 (Personnel time) |

---

## FinOps Maturity Model

The FinOps Foundation uses a **Crawl → Walk → Run** maturity model. Maturity is assessed **per capability** (or per process and domain), not for the organisation as a whole — each capability can be at a different level, and the goal is **not** to reach "Run" everywhere, but the level that delivers the right business value.

| Level | Typical characteristics of a capability at this level |
|:-----:|-------------|
| **Crawl** | Very little reporting and tooling, basic KPIs and processes, capability understood but not followed by all major teams, plans to address the "low-hanging fruit" |
| **Walk** | Capability understood and followed within the organisation, automation or processes cover most requirements, difficult edge cases identified but consciously not addressed ("informed ignoring"), medium to high goals and KPIs |
| **Run** | Capability understood and followed by all teams, difficult edge cases being addressed, very high goals and KPIs, automation is the preferred approach |

> **Source:** [FinOps maturity model](https://www.finops.org/framework/maturity-model/). Microsoft recommends assessing capabilities per team and reassessing every few months — see [FinOps assessment](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/manage/assessment).

### Crawl → Walk → Run Examples (per capability)

| Capability | Crawl | Walk | Run |
|-----------|-------|------|-----|
| **Allocation (tagging)** | Optional, inconsistent | Enforced via policy (audit) | Tag inheritance, automated remediation, deny on missing |
| **Reporting & Analytics** | Ad-hoc portal checks | Monthly reports, FinOps toolkit dashboards | Near-real-time dashboards over FOCUS data, automated anomaly alerts |
| **Rate Optimization** | None | Some reservation purchases for largest VMs | Systematic reservation + savings plan coverage, tracked utilisation |
| **Usage Optimization** | None | Quarterly Advisor reviews | Right-sizing recommendations actioned continuously |
| **Budgeting** | Annual budget only | Monthly budgets with alerts | Per-workload budgets with forecast alerts and automated actions |
| **FinOps Practice Operations (accountability)** | IT pays the bill | Cost visible to team leads | Engineers see the cost impact of their deployments |

---

## Glossary of Terms

### Azure Billing & Licensing

| Term | Definition |
|------|-----------|
| **Amortised cost** | The cost of a prepaid commitment (e.g. Reservation) spread evenly over the term |
| **Azure Hybrid Benefit (AHB)** | A licensing benefit that lets you use eligible Windows Server, SQL Server, RHEL, or SUSE licences on Azure |
| **Azure Prepayment** | Previously "monetary commitment" — an upfront payment towards Azure consumption under an EA |
| **Billing account** | The top-level billing entity in Azure (EA enrolment or MCA billing account) |
| **Billing profile** | An entity within an MCA billing account that groups subscriptions for invoicing |
| **Chargeback** | Allocating actual cloud costs back to the business units that consumed them |
| **Commitment-based pricing** | A billing model where you commit to usage or spend (1y or 3y) for a discount |
| **Consumption-based pricing** | Pay-as-you-go pricing — you pay for what you use with no upfront commitment |
| **Cost centre** | An organisational unit to which costs are attributed for financial tracking |
| **Dev/Test pricing** | Discounted Azure pricing for non-production workloads, available to Visual Studio subscribers |
| **Enterprise Agreement (EA)** | A multi-year licensing agreement between an organisation and Microsoft |
| **Incurred cost** | The actual metered cost for the current period (before amortisation of commitments) |
| **Licence Mobility** | The right to move eligible licences from on-premises to Azure under Software Assurance |
| **MACC** | Microsoft Azure Consumption Commitment — a contractual commitment to consume a set amount of Azure over a term |
| **Meter** | The unit of measurement for billing an Azure service (e.g. per hour, per GB, per transaction) |
| **Microsoft Customer Agreement (MCA)** | A simplified purchasing agreement that replaces EA for many customers |
| **Pay-as-you-go (PAYG)** | Consumption-based billing with no commitment — charged at retail rates |
| **Price sheet** | A customer-specific list of negotiated meter rates (available via API and exports for EA/MCA) |
| **Reservation** | A 1- or 3-year commitment for specific Azure resources at a discounted rate |
| **Savings Plan** | A 1- or 3-year commitment to a fixed hourly spend on eligible **compute** or **database** services at a discounted rate |
| **Showback** | Making cost data visible to business units for awareness, without financial charge-back |
| **Software Assurance (SA)** | A Microsoft licensing programme that provides upgrade rights, training, and migration benefits |
| **Spot VM** | An Azure VM using unused capacity at a deep discount, subject to eviction |
| **Subscription** | A billing and management container for Azure resources |

### Cost Management Concepts

| Term | Definition |
|------|-----------|
| **Anomaly detection** | Automated identification of unusual spending patterns in cost data |
| **Budget** | A spending threshold set at a scope with alert thresholds — it alerts (and can trigger actions) but does **not** cap spending |
| **Cost allocation** | The process of attributing cloud costs to teams, projects, or workloads |
| **Cost model** | A framework for estimating and forecasting the total cost of a workload |
| **FOCUS** | FinOps Open Cost and Usage Specification — an open, vendor-neutral schema for cost and usage data; Cost Management exports support FOCUS |
| **FinOps hubs** | A FinOps toolkit solution that ingests Cost Management exports into a scalable reporting platform |
| **Forecast** | A projected estimate of future spending based on historical trends |
| **Idle resource** | A deployed resource with little or no utilisation that is still incurring charges |
| **Orphaned resource** | A resource that is no longer associated with an active workload (e.g. unattached disk) |
| **Right-sizing** | Adjusting resource capacity (SKU, tier, instance count) to match actual demand |
| **Spending guardrail** | A policy, budget, or access control that prevents or alerts on overspending |
| **Tag inheritance** | A Cost Management setting that applies subscription and resource group tags to usage records for cost reporting |
| **TCO (Total Cost of Ownership)** | The full cost of running a workload — including infrastructure, licences, operations, and personnel |
| **Unit economics** | The cost per business-meaningful unit (e.g. cost per transaction, cost per user, cost per order) |
| **Waste** | Cloud spend that does not contribute to business value (idle resources, over-provisioning, orphaned assets) |

### Architecture & Design

| Term | Definition |
|------|-----------|
| **Active-active** | A deployment model where all instances handle traffic simultaneously |
| **Active-passive** | A deployment model where standby instances only activate during failover |
| **Auto-scaling** | Automatic adjustment of resource capacity based on demand signals |
| **Density** | The number of workloads or tenants served per unit of infrastructure |
| **Landing zone** | A pre-configured environment of subscriptions, policies, and shared services; CAF distinguishes the **platform landing zone** from **workload landing zones** (formerly application landing zones) |
| **Scale unit** | A defined boundary of resources that scales as a unit (e.g. a set of VMs + DB + storage) |
| **SKU (Stock Keeping Unit)** | A specific configuration or tier of an Azure service (e.g. Standard_D4s_v5) |
| **Tier** | A pricing level within a service (e.g. Basic, Standard, Premium) |

### FinOps-Specific

| Term | Definition |
|------|-----------|
| **Capability** | A functional activity in the FinOps Framework (22 capabilities across 4 domains) |
| **Cloud Centre of Excellence (CCoE)** | A cross-functional team responsible for cloud governance, standards, and best practices |
| **Domain** | A grouping of related FinOps capabilities (e.g. Optimize Usage & Cost) |
| **FinOps** | An operational framework and cultural practice that maximises the business value of technology |
| **FinOps Foundation** | The industry body (under The Linux Foundation) that defines the FinOps Framework, FOCUS, and certifications |
| **FinOps certifications** | Include FinOps Certified Practitioner, FinOps Certified Engineer, FinOps Certified Professional, and FOCUS Analyst |
| **Inform phase** | The FinOps phase focused on visibility, allocation, planning, and benchmarking |
| **Optimize phase** | The FinOps phase focused on rate and usage optimisation |
| **Operate phase** | The FinOps phase focused on governance, process, and continuous improvement |
| **Scope** | A defined segment of technology spend to which FinOps is applied |
| **Unit cost** | The cost normalised to a business metric (e.g. cost per API call) |

---

## Key Acronyms

| Acronym | Full Form |
|---------|-----------|
| **AHB** | Azure Hybrid Benefit |
| **ALZ** | Azure Landing Zone |
| **BYOL** | Bring Your Own Licence |
| **CAF** | Cloud Adoption Framework |
| **CCoE** | Cloud Centre of Excellence |
| **CSP** | Cloud Solution Provider |
| **DRI** | Directly Responsible Individual |
| **EA** | Enterprise Agreement |
| **FOCUS** | FinOps Open Cost and Usage Specification |
| **IaC** | Infrastructure as Code |
| **MACC** | Microsoft Azure Consumption Commitment |
| **MCA** | Microsoft Customer Agreement |
| **MPSA** | Microsoft Products and Services Agreement |
| **PAYG** | Pay-As-You-Go |
| **RBAC** | Role-Based Access Control |
| **RI** | Reserved Instance |
| **ROI** | Return on Investment |
| **SA** | Software Assurance |
| **SKU** | Stock Keeping Unit |
| **SLA** | Service Level Agreement |
| **SLO** | Service Level Objective |
| **SP** | Savings Plan |
| **TCO** | Total Cost of Ownership |
| **WAF** | Well-Architected Framework |

---

## Further Reading

| Resource | Link |
|----------|------|
| FinOps Foundation | [FinOps Foundation](https://www.finops.org/) |
| FinOps Framework | [Framework overview](https://www.finops.org/framework/) |
| FinOps with Microsoft Cloud | [Microsoft Learn — FinOps](https://learn.microsoft.com/en-us/cloud-computing/finops/) |
| FinOps toolkit | [FinOps toolkit overview](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/finops-toolkit-overview) |
| FOCUS | [What is FOCUS?](https://learn.microsoft.com/en-us/cloud-computing/finops/focus/what-is-focus) |
| WAF Cost Optimization | [Cost Optimization pillar](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/) |
| WAF Cost Optimization Training | [Microsoft Learn module](https://learn.microsoft.com/en-us/training/modules/azure-well-architected-cost-optimization/) |
| Cloud Adoption Framework | [CAF overview](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/overview) |
| Azure Architecture Centre | [Browse architectures](https://learn.microsoft.com/en-us/azure/architecture/browse/) |

---

[← Previous: Governance & Automation](/waf-cost-opt/04-governance-automation/){: .btn .btn-outline .fs-5 .mr-2 }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }
