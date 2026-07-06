---
title: 'The edge cases live in your data, not your test suite'
description: 'Two GeoPandas regression fixes, both invisible to clean test fixtures — and what that says about how spatial pipelines should be tested.'
date: 2026-06-18
tags: [testing, geopandas, data-quality]
---

The edge cases live in your data, not your test suite.

GeoPandas 1.1.1 shipped two regression fixes recently, and both are the kind of bug that
clean test data permanently hides. One: a GeoDataFrame constructor failure when `np.nan`
is the only geometry value. Two: `overlay` with `identity` breaking when input datasets
share a column name.

Neither is exotic. Both show up constantly in real data from joined sources — and never
in carefully constructed test fixtures, because nobody *constructs* a fixture where the
only geometry is NaN. That situation isn't designed. It's inherited, from an outer join
three steps upstream.

## The pattern

What I keep noticing in spatial pipeline CI: tests pass on well-formed geometries, then
the null geometry columns and duplicate field names from real data find the cracks. A
patch release two versions after a major bump that still ships a constructor regression
is a useful data point about where the actual edge cases live.

Unit tests answer "does my logic work on data shaped the way I imagined it?" Real
failures come from data shaped the way reality produced it. Those are different
questions, and the second one can't be answered by fixtures — only by checking the actual
data, at the pipeline boundary, on every run.

That's the design thesis behind [parqcheck](/projects/parqcheck/): a data contract as a
CI command. Row counts, nulls, schema drift, invalid geometries, missing CRS — checked
where the data is, with a non-zero exit code when it drifts.

## Practical version

- If you're on GeoPandas 1.1.0 in production, 1.1.1 is worth picking up.
- If you're upgrading from 0.14.x, test against **production data samples**, not
  synthetic ones. Sample the ugliest partition you have, not the demo file.
- Treat every library upgrade as a data-compatibility event, not just an API one.

The test suite tells you your code didn't change. Only the data can tell you it still
works.
