---
title: 'CRS mismatch: the failure mode that ships garbage with a clean exit code'
description: 'Two weeks of silently incomplete results, a coordinate system mismatch, and why GeoParquet 1.1 is the first format that can stop this at read time.'
date: 2026-05-28
tags: [geoparquet, crs, data-quality]
---

Two weeks of silently incomplete results before anyone noticed.

The research dashboard pipeline I was running at FREAC was returning partial data because
of a coordinate system mismatch between two of our sources. It only showed up past ~300K
records — which is exactly where the validation we had didn't run.

The failure looks like this: two files, both labeled correct, joined on geometry. One is
EPSG:4326, one is EPSG:3857. The join succeeds. The output looks fine. The exit code is
zero. The data is garbage.

That's what makes CRS mismatch the worst class of spatial bug: it isn't an error, it's a
*wrong answer*. Nothing in the stack has any reason to complain. Degrees and meters are
both just doubles.

## The fix, locally

Rebuilding the transformation layer with strict CRS checks at every join boundary — plus
automated schema tests — dropped the error rate to zero and improved processing time
about 35%, because we also stopped re-validating things twice out of paranoia.

That incident permanently changed how I think about data lineage. CRS and schema
invariants aren't documentation. They're reliability concerns, and they belong in the
critical path of the pipeline, not in a README.

(It's also the incident that eventually became
[parqcheck](/projects/parqcheck/) — the check I wished had existed, as a CI command.)

## The fix, structurally

GeoParquet 1.1 is the first format that can stop this at read time. The CRS lives in the
file metadata, so a compliant reader can flag the mismatch *before* the join runs — not
after someone notices the downstream analysis doesn't match reality.

1.0 files remain readable in compliant readers; that part is straightforward. But the
silent failure mode doesn't disappear until libraries actually enforce the check, and
that depends on ecosystem adoption, not just the spec update. The interesting open
question is whether GeoPandas and GDAL will treat CRS mismatch as a hard error in
1.1-compliant reads, or just a warning. A warning nobody reads is a README with extra
steps.

Until then: check it yourself, at every boundary, on every run. The mismatch you catch in
CI costs a failed job. The one you don't costs two weeks.
