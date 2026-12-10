---
layout: default
title: "03 — Tools & Calculators"
nav_order: 5
description: "Azure cost management tools — Pricing Calculator, Azure Catalyst (formerly Azure Migrate) business case, Microsoft Cost Management, Azure Advisor, the FinOps toolkit, and cost APIs."
permalink: /03-tools/
mermaid: true
---

# 🔧 03 — Tools & Calculators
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

Azure provides a rich set of tools for **estimating, tracking, optimising, and governing** cloud costs. These tools support the full cost management lifecycle — from initial planning through ongoing optimisation.

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart LR
    accTitle: The Azure cost tools across plan, track and optimise
    accDescr: Plan with the Pricing Calculator and the Azure Catalyst business case, track and analyse with Cost Management, cost analysis and anomalies, and budgets and alerts, then optimise with Azure Advisor and reservation and savings plan recommendations, feeding back into planning.
    subgraph PLAN["📐 Plan"]
        PC["🧮 Pricing\nCalculator"]
        CAT["🚚 Azure Catalyst\nbusiness case"]
    end

    subgraph TRACK["📈 Track & Analyse"]
        CM["💰 Cost\nManagement"]
        CA["📋 Cost Analysis\n& Anomalies"]
        BUD["🎯 Budgets\n& Alerts"]
    end

    subgraph OPT["🔄 Optimise"]
        ADV["🧭 Azure\nAdvisor"]
        RES["🔒 Reservation\nRecommendations"]
        SP["📊 Savings Plan\nRecommendations"]
    end

    PLAN --> TRACK --> OPT
    OPT -->|"Continuous\nfeedback"| PLAN
```

---

## Azure Pricing Calculator

The Azure Pricing Calculator lets you **estimate the cost of Azure services** before deployment. It is the primary tool for pre-deployment cost modelling.

| Aspect | Detail |
|--------|--------|
| **URL** | [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator) |
| **Cost** | Free |
| **Scope** | Per-solution estimate — mix and match Azure services |
| **Pricing options** | Pay-as-you-go, 1- or 3-year reservations, and savings plans where available |
| **Output** | Monthly cost estimate, exportable to Excel |
| **Currency** | Supports multiple currencies |

### Key Features

- **Service configuration** — select SKUs, tiers, instance counts, regions, and storage amounts
- **Saved estimates** — save and share estimates with team members (requires sign-in)
- **Negotiated prices** — when signed in, you can view estimates with your EA or MCA negotiated prices
- **Export** — download estimates as Excel for integration into proposals and business cases
- **Scenario comparison** — create multiple estimates to compare architectural options

> **Official documentation:** [Estimate costs with the Azure pricing calculator](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/pricing-calculator)

### CSA Tips for the Pricing Calculator

- **Build estimates together with the customer** — it serves as a design conversation tool, not just a pricing lookup
- **Include all components** — don't forget networking (egress, VPN gateways), storage transactions, logging, and monitoring
- **Model different tiers** — show the customer the cost difference between Basic, Standard, and Premium SKUs
- **Compare regions** — demonstrate regional pricing differences for pre-production environments
- **Factor in data transfer** — egress charges are often overlooked and can be significant

---

## Azure Catalyst (formerly Azure Migrate)

In November 2026, **Azure Migrate became Azure Catalyst**, extending migration into a broader modernisation service. Existing projects and workflows continue to work. For cost optimisation, its **business case** and **assessments** are the key capabilities — and the business case replaces the retired standalone **TCO Calculator** for on-premises vs. Azure comparisons.

| Phase | Capability | Cost Relevance |
|-------|-----------|---------------|
| **Discover** | Appliance (recommended), Collector, or inventory import | Inventory on-premises servers, databases, and web apps |
| **Decide** | **Business case** | On-premises vs. Azure total cost of ownership, year-on-year cash flow, utilisation-based insights, Azure Arc and sustainability views |
| **Plan** | **Assessments** | Azure readiness, right-sizing, Azure cost estimates for VMs, SQL, web apps, and Azure VMware Solution |
| **Plan** | **Dependency analysis** | Understand server dependencies for accurate grouping and sizing |
| **Execute** | Migration waves or direct server migration | Move workloads with the sizing and pricing assumptions from the business case |

> **Official documentation:** [What is Azure Catalyst (formerly Azure Migrate)?](https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview) · [Business case calculation](https://learn.microsoft.com/en-us/azure/migrate/concepts-business-case-calculation)

### What the Business Case Compares

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart TD
    accTitle: What the business case compares
    accDescr: On-premises costs cover hardware, software, datacenter and operations. Azure costs cover compute, storage, networking and management services such as Backup, Monitor and Update Manager.
    ON["🏢 On-Premises\nCosts"]
    ON --> HW["🖥️ Hardware\n(servers, storage, network)"]
    ON --> SW["💿 Software\n(licences, OS, DB)"]
    ON --> DC["🏗️ Datacenter\n(power, cooling, space)"]
    ON --> OPS["👥 Operations\n(admin, support, training)"]

    AZ["☁️ Azure\nCosts"]
    AZ --> COMP["💻 Compute"]
    AZ --> STOR["💾 Storage"]
    AZ --> NETA["🌐 Networking"]
    AZ --> MGMT["⚙️ Management\n(Backup, Monitor, Update Manager)"]

    style ON fill:#c0392b,color:#fff,stroke:#e74c3c
    style AZ fill:#196f3d,color:#fff,stroke:#27ae60
```

### CSA Tips for Migration Business Cases

- **Use it for executive conversations** — the business case is designed for business decision-makers, not engineers
- **Be conservative with assumptions** — overly optimistic projections erode trust when actuals differ
- **Include Azure Hybrid Benefit and commitment discounts** — they significantly improve the Azure-side numbers for customers with existing licences
- **Adjust labour and datacenter costs** — default values may not reflect the customer's actual operational costs
- **Base sizing on performance data** — use utilisation-based assessments rather than "as-is" sizing to avoid migrating overprovisioning

---

## Microsoft Cost Management

**Microsoft Cost Management** is the primary in-portal tool for tracking, analysing, and optimising Azure spending. Billing (invoices, payments, agreements) is a closely related experience in the same portal area.

| Aspect | Detail |
|--------|--------|
| **Location** | Azure portal → Cost Management |
| **Cost** | No charge for Azure subscriptions |
| **Scope** | Resource group, subscription, management group; EA billing account, department, and enrollment account; MCA billing account, billing profile, and invoice section; CSP customer |
| **Key features** | Cost analysis, anomaly detection, budgets, alerts, exports, cost allocation, recommendations |

> **Official documentation:** [What is Microsoft Cost Management?](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management) · [Understand and work with scopes](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-work-scopes)

### Cost Analysis

Cost Analysis is the core reporting interface within Cost Management. It provides customisable views of spending data.

| Feature | Description |
|---------|-------------|
| **Accumulated view** | Running total of costs over a period |
| **Daily view** | Day-by-day spending breakdown |
| **Smart views** | Built-in views with KPIs and insights, including **anomaly detection** (subscription scope) |
| **Group by** | Resource, resource group, service, tag, region, meter |
| **Filter** | Narrow by subscription, resource group, tag, service, location |
| **Forecast** | Projected spend based on a time-series linear regression model of historical usage |
| **Actual vs. amortised** | Switch between billed (actual) cost and amortised cost for commitments |
| **Export** | Download data or schedule exports (see below) |

### Key Questions Cost Analysis Answers

| Question | How to Answer |
|----------|---------------|
| How much have I spent this month so far? | Accumulated cost view, current billing period |
| What is my most expensive service? | Group by Service name, sort descending |
| Are there spending anomalies? | Smart view insights and **anomaly alerts** — not just manual inspection of the daily view |
| How does this month compare to last month? | Change date range, compare periods |
| Which team/project is spending the most? | Group by tag (requires consistent tagging or tag inheritance) |
| What is my forecast for end of month? | Enable forecast view |

> **AI assistance:** Azure Copilot can answer natural-language questions about your costs (for example "why did my spend increase?"). Copilot-based optimisation agents are in **preview** — check availability before relying on them. See [Analyze, estimate and optimize cloud costs using Azure Copilot](https://learn.microsoft.com/en-us/azure/copilot/analyze-cost-management).

### Budgets and Alerts

Budgets let you set **spending thresholds** and receive **alerts** when actual or forecasted cost approaches or exceeds them. Budgets **never stop or limit resources** by themselves.

| Feature | Description |
|---------|-------------|
| **Budget scope** | Any Cost Management scope — resource group, subscription, management group, and billing scopes |
| **Threshold alerts** | Up to 5 thresholds per budget (0.01%–1000%), each on **actual** or **forecasted** cost |
| **Alert recipients** | Email notifications to specified users |
| **Action Groups** | Trigger automated responses (e.g. shut down VMs, post to Teams) — **subscription and resource group scopes only** |
| **Budget types** | Cost budgets in the portal; usage budgets are available only through the API |

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart LR
    accTitle: Budget alert thresholds
    accDescr: A budget of 10,000 dollars a month raises alerts at 50, 75, 90 and 100 percent, and the 100 percent alert triggers an action group for automation.
    B["🎯 Set Budget\n(e.g., $10,000/mo)"]
    B --> T1["⚠️ 50% Alert\n($5,000)"]
    B --> T2["🟠 75% Alert\n($7,500)"]
    B --> T3["🔴 90% Alert\n($9,000)"]
    B --> T4["🚨 100% Alert\n($10,000)"]
    T4 --> AG["⚡ Action Group\n(automation)"]
```

**Other cost alerts:**

| Alert | Purpose |
|-------|---------|
| **Anomaly alerts** | Notify you of unexpected cost changes (subscription scope) |
| **Scheduled alerts** | Email a saved cost view on a schedule |
| **Reservation utilisation alerts** | Warn when commitment utilisation drops below a threshold |

> **Official documentation:** [Create and manage budgets](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets) · [Identify anomalies and unexpected changes in cost](https://learn.microsoft.com/en-us/azure/cost-management-billing/understand/analyze-unexpected-charges)

### Cost Management Exports

Exports are the **recommended, most scalable way** to get cost data out of Cost Management into Azure Storage for reporting and integration.

| Feature | Description |
|---------|-------------|
| **Frequency** | One-time, daily (month-to-date), or monthly (last month / last billing month) |
| **Destination** | Azure Storage account (Blob / ADLS Gen2) |
| **Format** | CSV or Parquet, with optional Gzip or Snappy compression |
| **Datasets** | Cost and usage details (actual, amortised, or **FOCUS**), price sheet, reservation details, reservation recommendations, reservation transactions |
| **Integration** | FinOps toolkit reports and FinOps hubs, Power BI, Microsoft Fabric, custom analytics |
| **API** | Exports API for programmatic management |

> **Official documentation:** [Create and manage exports](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-improved-exports)

---

## Azure Advisor

**Azure Advisor** is a personalised cloud consultant that provides **recommendations** across five categories, including cost.

| Aspect | Detail |
|--------|--------|
| **Location** | Azure portal → Advisor |
| **Cost** | Free |
| **Categories** | Cost, Security, Reliability, Operational Excellence, Performance |
| **Advisor score** | Per-category score that improves as you implement recommendations (cost score weighted by retail cost) |
| **Workbooks** | Cost Optimization workbook for a consolidated view of savings opportunities |

### Cost Recommendations

Advisor analyses your resource usage and configuration to identify cost-saving opportunities:

| Recommendation Type | Example |
|--------------------|---------|
| **Right-sizing VMs** | Downsize VMs with low CPU/memory utilisation (lookback configurable from 7 to 90 days) |
| **Shut down idle resources** | Identify VMs running with near-zero utilisation |
| **Reservation opportunities** | Recommend reservation purchases based on historical usage |
| **Savings Plan opportunities** | Recommend compute or database savings plan commitments based on 30 days of usage |
| **Unused resources** | Identify unattached disks, idle load balancers, unused public IPs |
| **Storage optimisation** | Recommend storage tier changes (Hot → Cool → Cold → Archive) |

> **Official documentation:** [Advisor cost recommendations](https://learn.microsoft.com/en-us/azure/advisor/advisor-reference-cost-recommendations) · [Cost Optimization workbook](https://learn.microsoft.com/en-us/azure/advisor/advisor-workbook-cost-optimization)

### CSA Tips for Azure Advisor

- **Start every cost review with Advisor** — it provides an immediate, personalised savings baseline
- **Follow the right order** — right-size and remove waste first, then buy reservations, then cover the rest with savings plans (Advisor right-sizing savings are estimated at retail rates)
- **Sort recommendations by estimated savings** — focus on the highest-impact items first
- **Track recommendation implementation** — Advisor scores improve as recommendations are addressed
- **Combine with Cost Analysis** — Advisor tells you what to change; Cost Analysis tells you how much you're spending

---

## Reporting and Visualisation

### FinOps Toolkit

Microsoft's open-source **[FinOps toolkit](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/finops-toolkit-overview)** is the recommended starting point for advanced cost reporting and automation on top of Cost Management:

| Component | Description |
|-----------|-------------|
| **FinOps hubs** | Scalable cost data platform built on Cost Management exports (FOCUS), with Azure Data Explorer or Microsoft Fabric |
| **Power BI reports** | Prebuilt reports over exports in storage or over FinOps hubs (KQL) — cost summary, rate optimisation, governance, and more |
| **Workbooks** | Azure Monitor workbooks for **cost optimisation** (Advisor and Resource Graph insights) and **governance** |
| **Azure Optimization Engine** | Extensible solution for custom optimisation recommendations |
| **PowerShell and Bicep modules** | Automate exports, hubs, and other FinOps tasks |
| **Open data** | Reference data such as pricing units, regions, and service mappings |

### Power BI

{: .warning }
> The **Cost Management connector for Power BI** is **deprecated and not recommended for new implementations**, and the Cost Management template app is EA-only and no longer updated. Use the **FinOps toolkit Power BI reports** instead, connected to Cost Management exports or FinOps hubs. See [Set up Power BI reports](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/power-bi/setup).

| Use case | Recommended approach |
|----------|---------------------|
| **Executive dashboards** | FinOps toolkit Power BI reports over exports |
| **Large or multi-tenant datasets** | FinOps hubs (Data Explorer or Fabric) with the KQL-based reports |
| **Chargeback and showback** | FOCUS exports with allocation tags, reported per business unit |

### Workbooks

Azure Monitor workbooks don't read Cost Management cost data natively. For operational cost views, use the **Advisor Cost Optimization workbook** and the **FinOps toolkit workbooks**, which combine Advisor recommendations and Azure Resource Graph data:

| Use Case | Description |
|----------|-------------|
| **Resource efficiency** | Identify idle, orphaned, or over-provisioned resources |
| **Commitment coverage** | Review reservation and savings plan opportunities and usage |
| **Governance** | Visualise tagging coverage, policy compliance, and other governance signals |

---

## Tool Selection Guide

| Scenario | Recommended Tool |
|----------|-----------------|
| Estimating cost of a new deployment | **Azure Pricing Calculator** |
| Building a migration business case | **Azure Catalyst (formerly Azure Migrate)** business case and assessments |
| Tracking current Azure spending | **Microsoft Cost Management** (Cost Analysis) |
| Detecting unexpected cost changes | **Cost Management** anomaly detection and anomaly alerts |
| Setting spending thresholds and alerts | **Cost Management Budgets** |
| Finding immediate savings opportunities | **Azure Advisor** |
| Building executive cost dashboards | **FinOps toolkit Power BI reports** (over exports or FinOps hubs) |
| Exporting cost data for external systems | **Cost Management Exports** (CSV/Parquet, FOCUS) |
| Automating cost data retrieval | **Cost Management APIs** (Exports, Cost Details, Query) |

---

## Key APIs for Cost Automation

| API | Purpose |
|-----|---------|
| **Exports API** | Automate scheduled cost data exports to storage (recommended for large datasets) |
| **Cost Details API** | Generate and download detailed, unaggregated cost data on demand (EA/MCA) |
| **Query API** | Custom, on-demand cost queries |
| **Forecast API** | Retrieve cost forecasts for a scope |
| **Budgets API** | Programmatically create and manage budgets |
| **Scheduled Actions API** | Manage anomaly alerts and scheduled alerts |
| **Cost Allocation Rules API** | Reallocate shared costs between subscriptions, resource groups, or tags |
| **Price Sheet API** | Retrieve negotiated meter rates |
| **Benefit Recommendations API** | Get savings plan recommendations based on usage |
| **Benefit Utilization Summaries API** | Track utilisation of reservations and savings plans |
| **Dimensions API** | List available dimensions for cost analysis |
| **Azure Retail Prices API** | Retrieve public retail prices without authentication |

> The older Consumption **Usage Details** API is in maintenance mode with deprecation planned — use Exports or the Cost Details API instead. See [Migrate from Consumption APIs](https://learn.microsoft.com/en-us/azure/cost-management-billing/automate/transition-consumption-apis-cost-management-apis).
>
> **Full API reference:** [Cost Management API documentation](https://learn.microsoft.com/en-us/rest/api/cost-management/)

---

[← Previous: Savings Opportunities](/waf-cost-opt/02-savings-opportunities/){: .btn .btn-outline .fs-5 .mr-2 }
[Next → 04 — Governance & Automation](/waf-cost-opt/04-governance-automation/){: .btn .btn-primary .fs-5 }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }
