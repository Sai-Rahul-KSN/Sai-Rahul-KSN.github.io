---
title: Enterprise Data Platform & Pipeline Architecture
tagline: Bronze/Silver/Gold lakehouse with streaming ingestion, dbt models, and observability on 10M+ records.
order: 3
kind: work
stack: [Python, Spark, Snowflake, Airflow, AWS, dbt]
metrics:
  - value: '+85%'
    label: ingestion throughput
  - value: '−50%'
    label: pipeline latency
  - value: '$500K'
    label: saved annually
---

## The problem

A reporting and analytics platform fed by 10M+ records across structured and unstructured
sources, with ingestion jobs that were slow, fragile, and expensive to re-run. Failures
surfaced downstream — in reports — instead of at the pipeline boundary where they
happened.

## The architecture

A multi-layer (Bronze/Silver/Gold) lakehouse on Snowflake and AWS:

- **Bronze** — raw landing with CDC and incremental loading, so a failed run never means
  a full reload. Airflow orchestrates batch and streaming ingestion side by side.
- **Silver** — conformed, validated entities. dbt models own the transformations, tested
  and versioned like code.
- **Gold** — consumption-ready marts, standardized so every dashboard reads the same
  definitions.

Around the layers: observability, alerting, and automated recovery tied to explicit
SLAs/SLOs, deployed through CI/CD.

## Results

- Ingestion throughput up **85%** through CDC + incremental loading instead of full
  reloads — the change that drove the **$500K annual** cost reduction.
- Query latency down **50%** via warehouse tuning and query optimization; reporting speed
  up 45%.
- Pipeline reliability up **45%**, failures down 40%, because recovery became automated
  policy instead of a person paged at night.
- Data governance built in, not bolted on: lineage, metadata, and RBAC with encryption,
  raising compliance 45%.

## What carried over

Every lesson in this build shows up in my open-source work: validation at the boundary
([parqcheck](/projects/parqcheck/)), columnar formats as the integration point
([geolake](/projects/geolake/)), and the conviction that reliability is an architecture
property, not a monitoring feature.
