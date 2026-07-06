---
title: parqcheck
tagline: Lightweight data-quality checks for Parquet and GeoParquet — runnable in CI, on nothing but DuckDB.
order: 2
kind: oss
stack: [Python, DuckDB, Parquet, GeoParquet, CI]
github: https://github.com/Sai-Rahul-KSN/parqcheck
metrics:
  - value: '1'
    label: runtime dependency (DuckDB)
  - value: '8+'
    label: check types incl. geometry & CRS
  - value: 'exit ≠ 0'
    label: on any failure — CI-native
---

## The problem

The most expensive data bugs do not throw errors. A pipeline runs green, ships numbers
that are quietly wrong, and someone finds out weeks later. The fix is not more unit
tests — those run on tidy fixtures. It is checking the *data* at the boundary, every run,
and failing loudly when it drifts.

I learned this the hard way: a research dashboard pipeline I worked on returned silently
incomplete results for two weeks because of a CRS mismatch between two sources that only
surfaced past ~300K records — exactly where the validation we had didn't run.

## What parqcheck does

`parqcheck` is the smallest version of a data contract: one command, zero infrastructure.
Point it at a Parquet file and a list of checks. It validates row counts, nulls, duplicate
keys, schema drift, and value ranges — and, when the file has a geometry column, invalid
geometries and missing CRS too. It prints a report and **exits non-zero on any failure**,
so it drops straight into a pipeline or CI.

```bash
parqcheck run data.parquet checks.json || echo "bad data, blocking the pipeline"
```

Checks are declared in JSON (or omitted for sensible defaults):

```json
{
  "checks": [
    { "type": "row_count", "min": 1 },
    { "type": "expected_columns", "columns": ["id", "name", "value", "geom"] },
    { "type": "not_null", "columns": ["id", "name"] }
  ]
}
```

## Design decisions

- **Geometry checks are first-class, not bolted on.** Most data-quality tools treat
  spatial columns as opaque blobs. The failure modes that actually burn spatial teams —
  invalid geometries, missing or mismatched CRS — are exactly the ones that never throw.
- **Exit codes over dashboards.** A check that can't block a pipeline is documentation.
  `parqcheck` is built to sit in the critical path.
- **DuckDB as the only dependency** — the same bet as [geolake](/projects/geolake/):
  every environment that can run `pip install duckdb` can run the contract.

## Where it fits

The edge cases live in your data, not your test suite. `parqcheck` runs where the data
is, on every run — so the CRS mismatch that costs two weeks gets caught in the first CI
job instead.
