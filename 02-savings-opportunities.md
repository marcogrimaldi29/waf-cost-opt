---
layout: default
title: "02 — Savings Opportunities"
nav_order: 4
description: "Azure rate optimization strategies — Reservations, Savings Plans for compute and databases, Azure Hybrid Benefit, Spot VMs, Dev/Test pricing, licensing programs, and regional pricing."
permalink: /02-savings-opportunities/
mermaid: true
---

# 💵 02 — Savings Opportunities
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

Rate optimisation is about getting **better prices for the same resources** — without changing your architecture or functionality. This is often the fastest path to measurable savings and maps directly to checklist item **CO:05** (Get the best rates from providers).

Savings vary widely by mechanism, term, resource, and region — see the comparison table below. Before committing, **right-size first**: commitments lock in whatever you are running today.

> **Official documentation:** [Get the best rates from providers](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/get-best-rates)

### Rate Optimisation Approach (from CO:05)

| Step | Guidance |
|------|----------|
| **Take an inventory** | List workload components and rank expenses from most to least expensive — start with the biggest cost drivers |
| **Check component permanence** | Only commit for components you expect to keep for at least the full term |
| **Commit gradually** | Increase commitments in stages as usage stabilises, and align end dates so commitments can be consolidated at renewal |
| **Remove underuse** | Watch amortised vs. actual cost and utilisation alerts; rescope (for example to shared), trade in, or cancel underused commitments |
| **Work with purchasing and licensing teams** | Share usage forecasts so agreements, price sheets, and renewals reflect real demand |
| **Use preproduction and trial offers** | Dev/Test pricing, trial offers, and bundles can lower the cost of non-production work |

---

## Savings Mechanism Comparison

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: Rate optimization strategies on Azure
    accDescr: Rate optimization branches into Azure Reservations, Azure Savings Plans, Azure Hybrid Benefit, Spot VMs, Dev/Test pricing, licensing programs and regional pricing.
    RATE["💵 Rate Optimization\nStrategies"]
    RATE --> RES["🔒 Azure\nReservations"]
    RATE --> SP["📊 Azure\nSavings Plans"]
    RATE --> AHB["🔄 Azure Hybrid\nBenefit"]
    RATE --> SPOT["⚡ Spot\nVMs"]
    RATE --> DEV["🧪 Dev/Test\nPricing"]
    RATE --> LIC["📄 Licensing\nPrograms"]
    RATE --> REG["🌍 Regional\nPricing"]
    style RATE fill:#196f3d,color:#fff,stroke:#27ae60
```

| Mechanism | Savings Range | Commitment | Flexibility | Best For |
|-----------|:------------:|:----------:|:-----------:|----------|
| **Reservations** | Up to **72%** | 1 or 3 years | Low–medium — specific product and region (VM instance size flexibility within a series) | Stable, predictable workloads |
| **Savings Plan for compute** | Up to **65%** | 1 or 3 years | High — any eligible compute service, any region | Diverse or evolving compute |
| **Savings Plan for databases** | Up to **35%** | 1 or 3 years | High — any eligible database service, any region | Diverse or evolving database estates |
| **Azure Hybrid Benefit** | Up to **80%** (Windows Server) / **85%** (SQL Server) when combined with reservations | Existing licences with Software Assurance or qualifying subscriptions | Medium | Customers with Windows Server, SQL Server, RHEL, or SUSE licences |
| **Spot VMs** | Up to **90%** | None | Very high — can be evicted | Fault-tolerant, batch, stateless |
| **Dev/Test Pricing** | Varies by service | None | High | Non-production environments |
| **Regional Pricing** | Varies by region and service | None | Varies | Workloads without region constraints |

---

## Azure Reservations

Reservations let you **commit to a specific resource type** for a 1-year or 3-year term in exchange for a significant discount over pay-as-you-go pricing.

### How Reservations Work

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart LR
    accTitle: How Azure Reservations work
    accDescr: Analyse usage with recommendations based on 7, 30 or 60-day lookbacks, identify stable resources, purchase the reservation, let the discount apply automatically, then monitor utilisation.
    A["📋 Analyse usage\n(recommendations use\n7/30/60-day lookbacks)"] --> B["🎯 Identify stable\nresources"]
    B --> C["🛒 Purchase\nreservation"]
    C --> D["💰 Discount\nautomatically applied"]
    D --> E["🔄 Monitor\nutilisation"]
```

| Aspect | Detail |
|--------|--------|
| **Scope** | Single resource group, single subscription, management group, or shared (billing context) |
| **Terms** | 1 year or 3 years |
| **Payment** | Upfront or monthly — the total cost is the same |
| **Discount type** | Billing discount — does not affect runtime state |
| **Flexibility** | VM reservations support instance size flexibility within the same series and region |
| **Exchangeable** | Within the same product family, for a new reservation of equal or greater value — **policy changes on 1 February 2027** (see below) |
| **Refundable** | Yes — cancellations are capped at **USD 50,000 per rolling 12 months** per billing profile or enrollment |

{: .warning }
> **Reservation exchange policy change (1 February 2027):** reservations bought **on or after** that date can't be exchanged if the service is also covered by savings plans (for example VMs, App Service, SQL Database). Reservations bought **before** it keep the right to **one final exchange**; renewals count as new purchases. Trading a reservation in for a savings plan remains allowed at any time, and services without savings plan coverage (such as Azure VMware Solution) aren't affected. See [Changes to the Azure reservation exchange policy](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reservation-exchange-policy-changes).

### Resources That Support Reservations

| Category | Examples |
|----------|---------|
| **Compute** | Virtual Machines, Azure Dedicated Host, Azure VMware Solution, Azure App Service (Premium v3 and later, Isolated v2 and later) |
| **Storage** | Azure Blob Storage and ADLS Gen2 (reserved capacity), Azure Files, Managed Disks (Premium SSD P30 and larger), Azure Backup storage, Azure NetApp Files |
| **Databases** | Azure SQL Database, Azure SQL Managed Instance, Azure Cosmos DB, Azure Database for PostgreSQL/MySQL, Azure Cache for Redis / Azure Managed Redis |
| **Analytics & data** | Azure Synapse Analytics, Azure Data Explorer, Microsoft Fabric capacity, Azure Databricks (pre-purchase), Azure Data Factory data flows |
| **AI** | Microsoft Foundry provisioned throughput |
| **Other** | Azure Red Hat OpenShift, Red Hat and SUSE software plans |

> **Full list:** [What are Azure Reservations?](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations)

### When to Use Reservations

- **Stable, predictable workloads** — VMs that run 24/7, databases with consistent vCore usage
- **Production environments** — workloads you know will run for the full term
- **Start with the minimum consistent usage** — commit to the baseline, cover spikes with pay-as-you-go or a savings plan

> **How recommendations are calculated:** reservation recommendations simulate your usage over the last **7, 30, and 60 days**. Right-size first and start with your most stable, highest-spend resources. See [Reservation recommendations](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reserved-instance-purchase-recommendations).

---

## Azure Savings Plans

Savings Plans offer a **flexible, commitment-based discount**: you commit to a fixed **hourly spend** for 1 or 3 years, and Azure applies discounted rates to eligible usage across services and regions until the commitment is used each hour. Unused commitment in an hour can't be carried forward.

There are **two types**:

| Type | Max discount | Covered services |
|------|:------------:|-----------------|
| **Savings plan for compute** | Up to **65%** | Virtual Machines, App Service, Azure Functions **Premium plan**, Container Instances, Dedicated Host, Container Apps, Spring Apps Enterprise |
| **Savings plan for databases** | Up to **35%** | Azure SQL Database (including serverless and Hyperscale), SQL Managed Instance, Azure Database for PostgreSQL and MySQL, Cosmos DB, Azure DocumentDB, Database Migration Service, SQL Server hourly licences on Azure VMs and Azure Arc |

| Aspect | Detail |
|--------|--------|
| **Commitment currency** | USD for MCA and MPA (CSP) customers; local currency for EA — always billed in local currency |
| **Payment** | Upfront or monthly — the total cost is the same |
| **Scope** | Single resource group, single subscription, management group, or shared |
| **Cancellation** | Savings plans **can't be cancelled, refunded, or exchanged** |
| **Pricing** | Savings plan prices can change on the first day of a month; current pricing applies to existing plans |
| **Trade-in** | Eligible reservations can be traded in for a savings plan |

> **Official documentation:** [What are savings plans?](https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-overview)

### Reservations vs. Savings Plans

| Dimension | Reservations | Savings Plans |
|-----------|:------------:|:-------------:|
| **Commitment** | Specific product configuration (e.g. VM series and region) | Hourly spend on eligible compute or database usage |
| **Flexibility** | Low–medium — tied to specific attributes | High — any eligible service and region within the plan type |
| **Max discount** | Up to **72%** | Up to **65%** (compute) / **35%** (databases) |
| **Scope** | Resource group, subscription, management group, or shared | Resource group, subscription, management group, or shared |
| **Best for** | Known, stable resources | Dynamic or evolving workloads |
| **Cancellation** | Refund within the USD 50,000 annual cap | Not cancellable |
| **Using both** | Applied **first** to matching usage | Covers **remaining** eligible usage — the same usage is never discounted twice |

### Decision Flow

```mermaid
%%{init: {"theme":"dark","themeVariables":{"primaryTextColor":"#ffffff","nodeBorder":"#27ae60","mainBkg":"#0d2136"}}}%%
flowchart TD
    accTitle: Choosing between a Reservation, a Savings Plan and pay-as-you-go
    accDescr: Right-size first. If usage is predictable for a specific resource, size and region, use a Reservation, then cover the remaining eligible usage with a Savings Plan. If usage is predictable across diverse or changing services, use a Savings Plan. If usage is variable or short-term, stay on pay-as-you-go.
    RS["📏 Right-size first"]
    RS --> START["🎯 Resource with\npredictable usage?"]
    START -->|"Yes — specific\nresource/size/region"| RES["🔒 Use Reservation\n(up to 72% savings)"]
    START -->|"Yes — diverse or\nchanging services"| SP["📊 Use Savings Plan\n(compute up to 65%,\ndatabases up to 35%)"]
    START -->|"No — variable or\nshort-term"| PAYG["💳 Stay on\nPay-As-You-Go"]
    RES --> STACK["🔄 Cover remaining eligible\nusage with a Savings Plan"]
    style RES fill:#1e8449,color:#fff
    style SP fill:#196f3d,color:#fff
```

> **Combining both:** Use Reservations for your most stable resources (highest discount), then cover remaining eligible usage with a Savings Plan. Reservations are applied first; the savings plan only discounts usage the reservations don't cover. After buying one, **wait at least seven days** before buying the other, so that recommendations reflect the purchase. See [Decide between a savings plan and a reservation](https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/decide-between-savings-plan-reservation).

---

## Azure Hybrid Benefit (AHB)

Azure Hybrid Benefit allows you to **use eligible on-premises licences** to cover the licence component of resources in Azure — you pay only the base compute rate.

### Eligible Licences

| Licence Source | Azure Benefit |
|---------------|---------------|
| **Windows Server** Standard or Datacenter core licences with active Software Assurance (or qualifying subscription licences) | Run Windows Server VMs at the base (Linux) compute rate; also applies to Azure Dedicated Host, AKS Windows nodes, and Azure Local |
| **SQL Server** Standard or Enterprise core licences with active Software Assurance (or qualifying subscription licences) | Cover the SQL licence cost on Azure SQL Database (vCore provisioned), SQL Managed Instance, SQL Server on Azure VMs, and SSIS in Azure Data Factory |
| **Linux subscriptions** (RHEL, SUSE) | Apply existing subscriptions to Azure VMs |

> **Official documentation:** [Azure Hybrid Benefit](https://azure.microsoft.com/pricing/offers/hybrid-benefit/) · [AHB for Windows Server](https://learn.microsoft.com/en-us/windows-server/get-started/azure-hybrid-benefit) · [AHB for Azure SQL](https://learn.microsoft.com/en-us/azure/azure-sql/azure-hybrid-benefit)

### Combining AHB with Other Discounts

AHB covers the **licence**; Reservations and Savings Plans discount the **compute**. Combined, they deliver the largest savings:

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart LR
    accTitle: Stacking Azure Hybrid Benefit with a Reservation
    accDescr: Start from the pay-as-you-go price, apply Azure Hybrid Benefit to remove the licence cost, then add a Reservation for combined savings of up to 80 percent for Windows and up to 85 percent for SQL.
    PAYG["💳 Pay-As-You-Go\n(baseline price)"]
    PAYG -->|"Apply AHB"| AHB["🔄 AHB\n(licence cost removed)"]
    AHB -->|"Add Reservation"| COMBO["💰 Combined\n(up to 80% Windows,\nup to 85% SQL)"]
```

| Scenario | Components | Savings vs. pay-as-you-go |
|----------|-----------|:-------------------------:|
| Windows VM (pay-as-you-go) | None | 0% |
| Windows VM + AHB | Licence removed | Varies by VM size (licence share of the price) |
| Windows VM + AHB + Reservation | Combined | Up to **80%** |
| SQL + AHB + Reservation | Combined | Up to **85%** |

### CSA Tips for AHB

- **Ask early:** "Do you have Windows Server or SQL Server *core* licences with active Software Assurance, or qualifying subscription licences?"
- **Check eligibility:** AHB requires core-based licences with SA or subscriptions — Server/CAL licences don't qualify, and an Enterprise Agreement is a purchasing vehicle, not a licence type. Each Windows Server VM needs a minimum of 8 core licences
- **Plan the migration window:** dual-use rights let you run licences on-premises and in Azure during migration — typically **180 days** (Windows Server Datacenter VMs have longer rights; check the product terms)
- **Mind the SQL fine print:** for Azure SQL Database, AHB applies to the **vCore provisioned** tier — not DTU or serverless
- **Centralised tracking:** Azure portal centralised management of AHB applies to **SQL Server** licences; track Windows Server assignments in your licence management process
- **Compliance:** ensure licences aren't double-used beyond the allowed dual-use period

---

## Spot VMs

Spot VMs provide access to **unused Azure compute capacity** at deeply discounted prices — up to **90% off** pay-as-you-go. However, Azure can **evict** Spot VMs when it needs the capacity back or when the price exceeds your maximum.

### Spot VM Characteristics

| Aspect | Detail |
|--------|--------|
| **Discount** | Up to 90% off pay-as-you-go |
| **Eviction notice** | At least 30 seconds, delivered via Azure Scheduled Events (best effort) |
| **Eviction types** | Capacity (Azure needs it back) or price (current price exceeds your max price; set max price to -1 to evict only for capacity) |
| **Eviction policy** | Deallocate (default — you keep paying for disks) or Delete |
| **Commitment** | None — fully consumption-based |
| **Availability** | Depends on region, VM size, and time of day |
| **SLA** | No availability SLA |

> **Official documentation:** [Azure Spot Virtual Machines](https://learn.microsoft.com/en-us/azure/virtual-machines/spot-vms)

### When to Use Spot VMs

| Good Fit | Poor Fit |
|----------|----------|
| Batch processing jobs | Stateful production workloads |
| CI/CD build agents | Single-instance databases |
| Dev/test environments | Mission-critical applications |
| Big data / analytics (Spark, Hadoop) | Workloads requiring guaranteed SLAs |
| Rendering / simulation | Long-running transactions |
| Stateless web tier behind load balancer | Stateful session-based apps |

### Eviction Handling Strategy

```mermaid
%%{init: {"theme":"dark"}}%%
flowchart TD
    accTitle: Handling Spot VM eviction
    accDescr: When a running Spot VM gets an eviction notice, save state within the 30-second window, then retry on another Spot VM or fall back to a pay-as-you-go VM.
    SPOT["⚡ Spot VM\nRunning"]
    SPOT -->|"Eviction\nnotice"| SAVE["💾 Save state\n(30s window)"]
    SAVE --> RETRY["🔄 Retry on\nother Spot VM"]
    SAVE --> FALLBACK["💳 Fall back to\nPay-As-You-Go VM"]
    style SPOT fill:#196f3d,color:#fff,stroke:#27ae60
```

---

## Dev/Test Pricing

Azure offers **discounted rates for non-production environments** through Dev/Test subscription offers for Visual Studio subscribers.

| Feature | Detail |
|---------|--------|
| **Eligibility** | Active Visual Studio subscribers (Enterprise, Professional, Test Professional) and MSDN Platforms — everyone using a Dev/Test subscription must have an active subscription |
| **Offers** | Enterprise Dev/Test (requires an EA), Pay-As-You-Go Dev/Test, Azure plan for Dev/Test (MCA, via a Microsoft representative), plus individual monthly Visual Studio credits |
| **Discounts** | No Windows licence charges on VMs, reduced rates on various services |
| **SLA** | No financially backed SLA — intended for development and testing only |
| **Governance** | Keep separate from production subscriptions |

### What Dev/Test Pricing Covers

- **Windows VMs** — run at Linux pricing (no Windows licence fee)
- **Azure SQL Database** — reduced rates
- **Azure App Service** and **Logic Apps** — discounted rates
- **Other services** — such as Cloud Services and HDInsight; check the pricing page for each service

> **Ensure separation:** Dev/Test subscriptions must not run production workloads. Reservations and savings plans with a shared or management group scope also apply to Dev/Test subscriptions.

---

## Regional Pricing

Azure pricing varies by region, so the same configuration can cost noticeably less elsewhere. The difference depends on the service and region pair — always compare for your specific configuration.

### When to Consider Regional Pricing

| Scenario | Guidance |
|----------|----------|
| **Pre-production environments** | Often have no data residency or latency constraints — consider lower-cost regions |
| **Disaster recovery** | DR region may have different pricing — compare before selecting |
| **Batch/analytics workloads** | Data processing with no user-facing latency requirements can often use any region |
| **Production** | Data residency, compliance, and latency usually constrain region choice |

### How to Compare Regional Pricing

1. Use the **Azure Pricing Calculator** — select different regions for the same configuration
2. Use the **[Azure Retail Prices API](https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices)** for programmatic comparison
3. For Spot VMs, compare prices and eviction rates across regions in the Azure portal when creating the VM

> **Tradeoff:** Using a different region for DR or pre-production can save money but increases networking complexity, may add data transfer charges, and may affect data residency compliance.

---

## Licensing Programs

Beyond individual savings mechanisms, Microsoft offers several **licensing and purchasing programs** that affect rate optimisation:

| Program | Description |
|---------|-------------|
| **Enterprise Agreement (EA)** | Multi-year organisational agreement with upfront **Azure Prepayment** (previously monetary commitment) and negotiated pricing |
| **Microsoft Customer Agreement (MCA)** | Simplified agreement for buying Azure, used for both self-service and Microsoft-negotiated purchases; consumption commitments are typically made through a **Microsoft Azure Consumption Commitment (MACC)** |
| **Cloud Solution Provider (CSP)** | Buy through a partner who bundles services and support; the partner manages reservation exchanges and refunds |
| **Microsoft Products and Services Agreement (MPSA) / Open Value** | Volume licensing agreements for software licences and Software Assurance |
| **Software Assurance** | Enables Azure Hybrid Benefit, License Mobility, and other migration benefits |

> **EA and MCA:** Direct EA customers can move to an MCA at renewal; indirect EA customers typically transition to CSP. Check the customer's agreement timeline when planning long commitments. See [Set up your MCA billing account](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/mca-setup-account).

### CSA Tips for Licensing Conversations

- **Engage the customer's licensing team early** — they may have untapped benefits in existing agreements
- **Check Software Assurance status** — this unlocks AHB and License Mobility
- **Align commitment purchases with agreement renewal cycles** — better budget planning and negotiation leverage
- **Consider the total cost of ownership** — licensing is part of the broader cost model, not just the Azure bill

---

## Summary: Decision Matrix

| Question | Recommendation |
|----------|---------------|
| Resources oversized or idle? | **Right-size or remove first** — then commit |
| Stable VM or database running 24/7 for the full term? | **Reservation** (1y or 3y) |
| Diverse compute changing sizes/services/regions? | **Savings Plan for compute** |
| Diverse database estate (SQL, PostgreSQL, MySQL, Cosmos DB)? | **Savings Plan for databases** |
| Have Windows Server/SQL Server core licences with SA? | **Azure Hybrid Benefit** |
| Fault-tolerant batch job? | **Spot VMs** |
| Non-production environment? | **Dev/Test pricing** |
| No region constraints? | **Compare regional prices** |
| High spend with EA/MCA/CSP? | **Negotiate commitments and volume discounts** |

---

[← Previous: Cost Optimization Deep Dive](/waf-cost-opt/01-cost-optimization-deep-dive/){: .btn .btn-outline .fs-5 .mr-2 }
[Next → 03 — Tools & Calculators](/waf-cost-opt/03-tools/){: .btn .btn-primary .fs-5 }

[🏠 Home](/waf-cost-opt/){: .btn .btn-outline .fs-3 }
