---
title: 'The 12x speedup hiding in a loop nobody was profiling'
description: 'A .to_crs() call inside a batch loop turned one geometry transformation into hundreds of thousands. Two days of debugging, one clean fix.'
date: 2026-06-04
tags: [geopandas, performance, python]
---

Two days of debugging before I caught it: `.to_crs()` inside a loop on a 400K+ row
GeoDataFrame.

I had vectorized everything I could in NumPy and Pandas. The pipeline was still slow. The
profiler eventually pointed at the inner loop, where I was reprojecting per batch —
turning what should have been one geometry transformation into hundreds of thousands of
them.

## The mechanism

Reprojection isn't a cheap column operation. Every `.to_crs()` call walks the geometry
column, rebuilds every geometry object, and pays the coordinate-transform cost for each
vertex. Do that once on 400K rows and it's fine. Do it once *per batch, per iteration*,
and you've multiplied the most expensive operation in the pipeline by your loop count —
while every individual call still looks innocent in the code.

The fix was almost embarrassingly small:

- **One upfront reprojection** to the working CRS before the loop.
- **A spatial index** for the per-batch lookups the loop actually needed.

Same logic, same outputs. **12x speedup.**

## Why this one stings

This isn't an obscure gotcha. It's the kind of thing that should be in every "GeoPandas
performance" guide — and somehow isn't. The pattern generalizes well beyond geospatial:

- The expensive call that's cheap in isolation and fatal in a loop.
- Vectorizing the visible math while the hidden object churn dominates the runtime.
- Trusting that "it's a library function" means "it's optimized for my calling pattern."

The profiler found in an afternoon what two days of code-reading didn't, because the
offending line looked *correct*. It was correct. It was just running 300,000 more times
than it needed to.

How many other 12x speedups are hiding inside loops nobody is profiling?
