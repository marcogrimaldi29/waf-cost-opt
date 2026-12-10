---
layout: default
title: "04 — Governance & Automation"
nav_order: 6
description: "Cost governance on Azure — CAF governance, landing zone resource organisation, tagging and tag inheritance, Azure Policy, budgets and alerts, access controls, and cost automation patterns."
permalink: /04-governance-automation/
mermaid: true
---

# 🛡️ 04 — Governance & Automation
{: .no_toc }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }

<details open markdown="block">
  <summary>📑 Table of Contents</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## Overview

Cost governance ensures that cost discipline is **enforceable, repeatable, and sustainable** — not dependent on individual awareness. At workload level this maps to checklist items **CO:01** (culture of financial responsibility) and **CO:04** (spending guardrails); at organisation level it is part of the **Cloud Adoption Framework (CAF) Govern** methodology.

Without governance:
- Budgets exist on paper but are exceeded without consequence
- Resources are deployed without cost awareness
- Tagging is inconsistent, making cost attribution impossible
- Orphaned resources accumulate silently

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: The areas of cost governance
    accDescr: Cost governance covers resource organisation, tagging strategy, budgets and alerts, Azure Policy, automation and access controls.
    GOV["🛡️ Cost Governance"]
    GOV --> ORG["📁 Resource\nOrganisation"]
    GOV --> TAG["🏷️ Tagging\nStrategy"]
    GOV --> BUD["🎯 Budgets &\nAlerts"]
    GOV --> POL["📜 Azure\nPolicy"]
    GOV --> AUT["⚡ Automation"]
    GOV --> RBAC["🔒 Access\nControls"]
    style GOV fill:#196f3d,color:#fff,stroke:#27ae60
```

---

## Cost Governance in the Cloud Adoption Framework

CAF treats governance as a **continuous process**: build a cloud governance team once, then repeatedly **assess risks → document policies → enforce → monitor**. Cost management is one of the governance categories, alongside security, regulatory compliance, operations, data, resource management, and AI.

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart LR
    accTitle: The CAF governance cycle
    accDescr: Build the governance team once, then assess cloud risks, document policies, enforce policies and monitor compliance, which leads back to assessing risks.
    T["👥 Build governance\nteam (once)"] --> R["⚠️ Assess\ncloud risks"]
    R --> D["📝 Document\npolicies"]
    D --> E["📜 Enforce\npolicies"]
    E --> M["📊 Monitor\ncompliance"]
    M --> R
```

| CAF guidance | What it means for cost |
|--------------|------------------------|
| **Example cost policies** | **CM01** — workload teams must set budget alerts at resource group level; **CM02** — Azure Advisor cost recommendations must be reviewed |
| **Monitor first** | Don't block actions you don't yet understand — start by monitoring compliance, then move to stricter enforcement |
| **Prefer block lists** | Block a short list of services you shouldn't use rather than maintaining a long allow list |
| **Delegate enforcement** | Platform teams apply policies that workloads inherit; workload teams enforce governance within their own scope |
| **Automate cost governance** | Enforce tagging for cost allocation, use Advisor and the cost optimisation workbook, and set up anomaly detection |

> **Official documentation:** [CAF Govern](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/) · [Example cloud governance policies](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/document-cloud-governance-policies#example-cloud-governance-policies) · [Enforce cloud governance policies](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/enforce-cloud-governance-policies)
>
> For how CAF, WAF, and FinOps divide cost responsibilities, see [Where the pillar fits](/waf-cost-opt/01-cost-optimization-deep-dive/#where-the-pillar-fits-caf-waf-and-finops).

---

## Resource Organisation

A well-structured Azure hierarchy is the foundation of cost governance. The hierarchy determines how policies and access are inherited, and how costs are attributed, reported, and controlled. The Azure landing zone architecture recommends organising management groups by **workload archetype** (for example Corp/Internal and Online), not by environment.

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: A CAF management group hierarchy
    accDescr: The tenant root group holds an intermediate root management group with Platform, Workload landing zones, Sandboxes and Decommissioned groups. Workload landing zones split into Corp and Online, and Corp holds separate dev, test and prod subscriptions for workload A.
    ROOT["🏢 Tenant Root\nGroup"]
    ROOT --> INT["📁 Intermediate root\nmanagement group"]
    INT --> PLAT["📁 Platform\n(Identity, Management,\nConnectivity, Security)"]
    INT --> WLZ["📁 Workload landing zones\n(formerly Landing zones)"]
    INT --> SBX["📁 Sandboxes"]
    INT --> DEC["📁 Decommissioned"]

    WLZ --> CORP["📁 Corp / Internal"]
    WLZ --> ONL["📁 Online"]

    CORP --> SUBD["📂 Subscription\n(Workload A Dev)"]
    CORP --> SUBT["📂 Subscription\n(Workload A Test)"]
    CORP --> SUBP["📂 Subscription\n(Workload A Prod)"]

    style INT fill:#1e8449,color:#fff,stroke:#27ae60
    style WLZ fill:#196f3d,color:#fff,stroke:#27ae60
```

> **Official documentation:** [Management groups in Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups) · [Manage application development environments](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/management-application-environments)

### Organisation Principles for Cost

| Principle | Implementation |
|-----------|---------------|
| **Separate environments by subscription, not by management group** | Give each workload environment (dev, test, prod) its own subscription under the same archetype management group — this enables Dev/Test pricing and per-environment budgets, while keeping the **same policies** through the whole promotion path |
| **Align subscriptions to workloads** | Makes cost attribution natural — each subscription maps to a workload and cost owner |
| **Use management groups for policy inheritance** | Apply cost policies (e.g. allowed regions, allowed SKUs) at the archetype management group level; keep assignments at the root to a minimum |
| **Use the Sandboxes management group for experimentation** | Sandbox subscriptions get looser policies but should be isolated from landing zone networks and tightly budgeted |
| **Use resource groups for lifecycle management** | Group resources that share the same lifecycle — easier to identify and clean up |
| **Retire through Decommissioned** | Move unused subscriptions to the Decommissioned management group until all resources are deleted |

> **Why not Production and Non-Production management groups?** CAF advises against environment-based management groups: different policies per environment let deployments pass in dev and fail in prod, and the number of management groups grows with every workload. Express cost differences between environments through **SKU parameters, budgets, and schedules** instead.

---

## Tagging Strategy

Tags are the primary mechanism for **cost attribution, reporting, and chargeback/showback** in Azure. Without consistent tagging, cost analysis is limited to resource-level views.

### Recommended Cost Tags

| Tag Name | Purpose | Example Value |
|----------|---------|---------------|
| `CostCenter` | Map to organisational cost centre | `CC-12345` |
| `Owner` | Identify who is responsible | `team-platform@contoso.com` |
| `Environment` | Classify environment type | `Production`, `Development`, `Staging` |
| `Project` | Associate with project or initiative | `Project-Phoenix` |
| `Application` | Identify the application or workload | `ERP-Backend` |
| `BusinessUnit` | Map to business division | `Engineering`, `Marketing` |
| `Criticality` | Indicate business criticality | `High`, `Medium`, `Low` |
| `DataClassification` | Data sensitivity (also useful for security) | `Confidential`, `Internal`, `Public` |

### Tagging Enforcement

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart LR
    accTitle: The tagging enforcement cycle
    accDescr: Define the tag taxonomy, enforce it with Azure Policy, audit tag compliance, remediate non-compliant resources and report costs by tag.
    DEFINE["📋 Define\ntag taxonomy"] --> ENFORCE["📜 Enforce\nvia Azure Policy"]
    ENFORCE --> AUDIT["📊 Audit tag\ncompliance"]
    AUDIT --> REMEDIATE["🔧 Remediate\nnon-compliant resources"]
    REMEDIATE --> REPORT["📈 Report costs\nby tags"]
```

| Enforcement Level | Azure Policy Effect | Description |
|-------------------|:-------------------:|-------------|
| **Audit** | `audit` | Flag non-compliant resources but don't block deployment |
| **Deny** | `deny` | Block deployment of resources missing required tags |
| **Modify** | `modify` | Automatically add or correct tags on deployment |
| **Inherit** | `modify` | Copy tag values from the resource group or subscription onto resources |

### Tag Inheritance

There are **two different mechanisms**, and they solve different problems:

| Mechanism | What it does | Best for |
|-----------|-------------|----------|
| **Azure Policy** — "Inherit a tag from the resource group" / "Inherit a tag from the subscription" (plus "…if missing" variants) | Adds the tag **to resources** when they are created or updated (Modify effect; existing resources need a remediation task) | When the tag must physically exist on the resource (automation, security, operations) |
| **Cost Management tag inheritance** | Applies billing account, subscription, and resource group tags **to usage records** (not to resources) — no remediation needed, and it also covers resources that don't emit tags | **Cost reporting and allocation** — the preferred option for showback/chargeback |

> **Official documentation:** [Group and allocate costs using tag inheritance](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/enable-tag-inheritance) · [Assign policy definitions for tag compliance](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies)

> **CSA Tip:** Start with `CostCenter`, `Owner`, and `Environment` as mandatory tags, and switch on Cost Management tag inheritance so that cost reports pick them up from resource groups and subscriptions.

---

## Azure Policy for Cost Control

Azure Policy provides **declarative guardrails** that prevent cost-increasing actions before they happen.

### Cost-Relevant Built-In Policies

| Policy | Effect | Cost Impact |
|--------|:------:|-------------|
| **Allowed locations** | Deny | Prevent deployment to expensive or unapproved regions |
| **Allowed virtual machine size SKUs** | Deny | Prevent deployment of oversized or premium VMs |
| **Require a tag on resources** | Deny | Ensure cost attribution tags are always present |
| **Inherit a tag from the resource group** | Modify | Automate tag propagation onto resources |
| **Not allowed resource types** | Deny | Block expensive or unapproved resource types (a block list — CAF's preferred approach) |
| **Storage accounts should be limited by allowed SKUs** | Deny | Prevent premium storage where standard suffices |

> **Official documentation:** [Azure Policy built-in definitions](https://learn.microsoft.com/en-us/azure/governance/policy/samples/built-in-policies)

### Custom Policy Examples

| Scenario | Policy Logic |
|----------|-------------|
| **Limit VM sizes in sandboxes** | Deny any VM SKU larger than D4s_v5 in the Sandboxes management group |
| **Require reservation tag** | Audit resources that could benefit from reservations but lack a tracking tag |
| **Block premium services** | Deny Premium-tier deployments where a workload's cost model doesn't justify them |
| **Enforce shutdown schedule** | Require the `AutoShutdown` tag on all VMs |

### Policy Assignment Strategy

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: Where to assign cost policies in the management group hierarchy
    accDescr: Baseline policies such as allowed regions and tags go on the intermediate root. The Platform group gets infrastructure policies, the workload landing zones group gets cost guardrails on SKUs and resource types, and Sandboxes get looser policies with tight budgets. Corp and Online apply the same policies to dev, test and prod.
    INT["🏢 Intermediate root MG\n(baseline policies:\nallowed regions, tags)"]
    INT --> PLAT["📁 Platform MG\n(infra-specific policies)"]
    INT --> WLZ["📁 Workload landing zones MG\n(cost guardrails: SKUs,\nresource types)"]
    INT --> SBX["📁 Sandboxes MG\n(looser policies,\ntight budgets)"]

    WLZ --> CORP["📁 Corp / Internal\n(same policies for\ndev, test, prod)"]
    WLZ --> ONL["📁 Online\n(same policies for\ndev, test, prod)"]

    style INT fill:#1e8449,color:#fff,stroke:#27ae60
    style WLZ fill:#196f3d,color:#fff,stroke:#27ae60
```

---

## Budgets and Spending Guardrails

Budgets can be set at **any Cost Management scope** and trigger notifications (and, at subscription and resource group scope, automated actions) when actual or forecasted spending approaches defined thresholds. Budgets are evaluated on **actual cost** and **never cap spending** on their own.

### Budget Configuration

| Parameter | Guidance |
|-----------|---------|
| **Scope** | Start at subscription level, then add resource group budgets for high-spend workloads (CAF example policy CM01) |
| **Amount** | Based on cost model (CO:02) — include buffer for unplanned spending (10–20%) |
| **Reset period** | Monthly (aligns with billing cycles) |
| **Thresholds** | Set alerts at 50%, 75%, 90%, and 100% of budget, plus a forecasted-cost alert at 100% |
| **Alert recipients** | Subscription owners, workload owners, FinOps team |

### Complementary Alerts

| Alert | Use Case |
|-------|----------|
| **Anomaly alerts** | Catch unexpected cost changes early (subscription scope) |
| **Reservation utilisation alerts** | Detect underused commitments before they waste money |
| **Advisor alerts** | Notify owners when new cost recommendations appear |

### Automated Budget Actions

When budget thresholds are reached, **Action Groups** (subscription and resource group budgets only) can trigger automated responses:

| Action | Use Case |
|--------|----------|
| **Send email** | Notify team leads and finance |
| **Run Azure Function** | Execute custom logic (e.g. tag non-essential resources for review) |
| **Trigger Logic App** | Post to Teams, create a service ticket |
| **Scale down resources** | Reduce VM sizes or scale sets in non-production |
| **Shut down VMs** | Stop non-essential VMs in dev/test environments |

> **Caution:** Automated shutdowns should only apply to non-production environments. Never auto-stop production workloads based on budget alerts alone.

---

## Access Controls (RBAC) for Cost

Access control determines who can **deploy resources, view costs, and modify budgets**. Cost visibility combines **Azure RBAC roles** (on management groups, subscriptions, and resource groups) with **billing roles** (on EA or MCA billing scopes).

### Cost-Related Azure RBAC Roles

| Role | Permissions |
|------|------------|
| **Cost Management Reader** | View cost data and configuration (e.g. budgets, exports) |
| **Cost Management Contributor** | View costs and manage cost configuration (budgets, exports, views, alerts) |
| **Billing Reader** | Read billing data for a subscription or management group |
| **Owner / Contributor** | Full or write access to resources, including cost configuration at that scope |

### Billing Roles

| Agreement | Roles relevant to cost |
|-----------|------------------------|
| **Enterprise Agreement** | Enterprise Administrator (and read-only), Department Administrator (and read-only), Account Owner — department admins and account owners see charges only if "view charges" is enabled |
| **Microsoft Customer Agreement** | Owner, Contributor, or Reader at billing account, billing profile, or invoice section scope; Invoice manager; Azure subscription creator |

> Cost Management doesn't support **management group** scope for MCA billing accounts — use billing profile or invoice section scopes instead. See [Understand and work with scopes](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-work-scopes).

### Principle of Least Privilege for Cost

- **Developers** should see the cost of their resource groups (Cost Management Reader on RG)
- **Team leads** should see subscription-level costs and manage budgets (Cost Management Contributor on subscription)
- **FinOps team** should see cross-subscription costs (Cost Management Reader on management group for EA, or billing profile Reader for MCA)
- **Finance** should see billing data and invoices (EA read-only administrator, or MCA billing account/billing profile Reader)

---

## Cost Automation Patterns

Automation reduces the **operational overhead** of cost management and ensures consistency.

### Auto-Shutdown for Dev/Test VMs

| Feature | Detail |
|---------|--------|
| **Built-in** | Azure VM auto-shutdown (Operations → Auto-shutdown) |
| **Schedule** | Set shutdown time and timezone — VMs stop automatically |
| **Notifications** | Optional email or webhook 30 minutes before shutdown (configurable through ARM/Bicep/Terraform) |
| **Limitation** | Does not auto-start — use Start/Stop VMs v2, Scheduled Actions, or Azure Automation for that |

### Start/Stop VMs v2

The **Start/Stop VMs v2** solution uses Azure Functions and Logic Apps to manage VM schedules.

| Feature | Detail |
|---------|--------|
| **Start and stop** | Schedule both start and stop times |
| **Scope** | Subscriptions, resource groups, or a list of VMs |
| **Sequencing** | Start/stop VMs in order (useful for multi-tier apps) |
| **Status** | Supported, but no new feature development — only updates needed to stay on supported runtimes |

> **Newer option:** **Scheduled Actions** (the ComputeSchedule API) runs start, deallocate, or hibernate operations on batches of VMs, either straight away or scheduled up to 14 days ahead, and handles throttling and retries for you, with no separate solution to deploy. See the [ComputeSchedule REST API reference](https://learn.microsoft.com/en-us/rest/api/computeschedule/) and the [Start/Stop VMs v2 overview](https://learn.microsoft.com/en-us/azure/azure-functions/start-stop-v2/overview).

### Azure Automation Runbooks

For custom cost automation, **Azure Automation runbooks** (PowerShell 7.4/7.6 or 5.1, Python 3.10) can:

- Right-size VMs based on Azure Advisor recommendations
- Delete unattached managed disks
- Remove unused public IP addresses
- Scale down resources on weekends
- Generate and email cost reports

> PowerShell 7.1/7.2 and Python 2.7/3.8 runbook runtimes were retired on 30 September 2026 — migrate older runbooks. See [Azure Automation runbook types](https://learn.microsoft.com/en-us/azure/automation/automation-runbook-types).

### Infrastructure as Code (IaC)

IaC practices inherently support cost governance:

| Practice | Cost Benefit |
|----------|-------------|
| **Template-based deployment** | Ensures consistent, approved resource configurations |
| **Parameter constraints** | Limit SKU choices and instance counts in templates |
| **Drift detection** | Identify manual changes that may increase costs |
| **Environment parity** | Deploy non-production environments from the same templates with lower SKU parameters — same policies, smaller footprint |
| **Destroy and recreate** | Ephemeral environments cost nothing when they don't exist |

---

## Governance Maturity Self-Check

A practical heuristic for assessing cost governance practices — **not an official Microsoft model**. For the official workload-level progression, use the five-level [Cost Optimization maturity model](/waf-cost-opt/01-cost-optimization-deep-dive/#the-maturity-model).

| Practice | Basic | Standard | Advanced |
|----------|:-----:|:--------:|:--------:|
| **Tagging** | Optional, inconsistent | Mandatory tags enforced via Policy (audit) | Cost Management tag inheritance, automated remediation, deny on missing |
| **Budgets** | Annual budget exists on paper | Monthly budgets with alerts at 75%, 100% | Forecast alerts, anomaly alerts, per-workload budgets with automated actions |
| **RBAC** | Everyone is Owner or Contributor | Cost Management Reader for developers | Least-privilege with billing roles and custom roles per team |
| **Policy** | No policies | Allowed regions and VM sizes in audit mode | Enforced (deny) initiatives covering tags, SKUs, regions, assigned by archetype |
| **Automation** | Manual shutdown of unused resources | Auto-shutdown on dev/test VMs | IaC, scheduled scaling, automated right-sizing |
| **Reporting** | Ad-hoc portal checks | Monthly cost reviews | Automated FinOps dashboards, chargeback/showback |

---

## CSA Tips for Governance Conversations

- **Start with tagging** — it's the lowest-friction, highest-impact governance practice
- **Don't enforce `deny` policies on day one** — CAF recommends a monitor-first approach: start with `audit`, build compliance, then switch to `deny`
- **Separate environments by subscription early** — it unlocks Dev/Test pricing and per-environment budgets, without forking policies
- **Automate what you can** — manual cost management doesn't scale
- **Make cost visible** — teams that can see their spending make better decisions

---

[← Previous: Tools & Calculators](/waf-cost-opt/03-tools/){: .btn .btn-outline .fs-5 .mr-2 }
[Next → 05 — FinOps Appendix](/waf-cost-opt/05-appendix-finops/){: .btn .btn-primary .fs-5 }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }
