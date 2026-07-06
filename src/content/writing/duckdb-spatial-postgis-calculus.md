---
title: "DuckDB 1.4 changes the PostGIS calculus for analytical workloads"
description: 'Spatial predicate pushdown into Parquet means spatial filters now run at the storage layer. Where that matters — and where PostGIS still wins.'
date: 2026-06-25
tags: [duckdb, postgis, geoparquet]
---

DuckDB 1.4's spatial join performance is the closest I've seen it get to making PostGIS
optional for analytical workloads.

The 1.4 release ships `ST_Intersects` pushdown into Parquet predicate filtering — spatial
filters now run at the storage layer. DuckDB skips rows that fail the geometry test *in
the Parquet file*, before they ever reach memory. Published benchmarks show 3–5x speedups
on 100M+ row spatial joins.

## Why pushdown matters more than raw join speed

The traditional flow for a spatial filter over a big file: read everything into memory,
build or probe an index, discard the 95% of rows you never wanted. Pushdown inverts
that — the row-group statistics in the Parquet file do the coarse filtering for free, and
the engine only materializes candidates.

For data that lives in GeoParquet on object storage, that's not an optimization, it's a
different architecture. The expensive step (moving data) shrinks in proportion to your
filter selectivity.

## My read on the architecture split

Predicate pushdown into columnar storage and PostGIS's GiST indexing are solving
different problems:

- **Read-heavy analytical work over GeoParquet on S3** — DuckDB 1.4 is now my first
  call. No server, no ETL into a database, filters run at the storage layer.
- **Write-heavy or transactional spatial work** — still PostGIS, without hesitation.
  Mutable state, concurrent writers, and point lookups are exactly what GiST-indexed
  tables are for.

The mistake would be reading the benchmarks as "DuckDB replaces PostGIS." It replaces a
specific *usage* of PostGIS — the one where an analytical query was forced through a
transactional database because there was nowhere else to run it.

Synthetic benchmarks and production workloads diverge, as always. The 100M-row numbers
come from clean, well-partitioned files; real GeoParquet in the wild has skewed
geometries and worse row-group locality. But even discounting for that, storage-layer
spatial filtering is the direction the whole stack is moving — it's the same bet
[geolake](/projects/geolake/) makes: get spatial data into columnar formats, and the
engines will keep making that decision look better every release.
