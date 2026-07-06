---
title: "80% of my spatial joins didn't need the heavy framework"
description: 'Six months of daily spatial work at FREAC: the same joins were faster and cleaner in plain PostGIS than in ArcGIS or full GeoPandas pipelines.'
date: 2026-06-11
tags: [postgis, duckdb, tooling]
---

80% of the spatial joins I ran at FREAC were faster in PostGIS than in GeoPandas or
ArcGIS.

Six months of daily spatial work. The same joins, the same aggregations, over and over.
And the cost of the heavy tools shows up in debugging time, not just query time.

## The abstraction layers aren't free

A problem PostGIS solves in twenty minutes can eat two days when something goes wrong
inside ArcGIS or a full GeoPandas pipeline. You're not paying for features — you're
paying for complexity you don't need. Every layer between you and the join is a place
where an error message gets vaguer, a type conversion gets implicit, and a performance
cliff gets invisible.

I've become convinced that defaulting to the heaviest tool is one of the most common
unforced errors in geospatial work. The default should run the other way: start with the
database (PostGIS, or DuckDB-spatial for file-based analytical work), and escalate to the
framework only when the task actually demands it.

## Where the heavy tools do belong

This isn't a hot take against the tools themselves:

- **ArcGIS** belongs when stakeholders need enterprise cartography or specific
  institutional integration. That's real value.
- **GeoPandas** belongs in notebooks, where you want the viz ecosystem and the
  interactive iteration loop.

But the daily-grind joins-and-aggregations work doesn't need either. It needs a spatial
predicate, an index, and an engine that's been optimizing joins for twenty years.

## The calibration

The question I now ask before reaching for a tool: *is this a cartography problem, an
exploration problem, or a join problem?* Only the first two justify a framework. The
third is SQL, and pretending otherwise is how a twenty-minute task becomes a two-day one.
