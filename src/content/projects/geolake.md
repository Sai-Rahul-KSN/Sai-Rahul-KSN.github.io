---
title: geolake
tagline: Turn any GIS file into a SQL-queryable GeoParquet table — using nothing but DuckDB.
order: 1
kind: oss
stack: [Python, DuckDB, GeoParquet, Spatial SQL]
github: https://github.com/Sai-Rahul-KSN/geolake
metrics:
  - value: '1'
    label: runtime dependency (DuckDB)
  - value: '4'
    label: GIS formats in (SHP, GeoJSON, GPKG, FGB)
  - value: '2 cmds'
    label: from GIS file to spatial SQL
---

## The problem

For years, spatial data lived in its own world: separate tools, separate file formats,
usually a separate team. Joining it to the rest of the business meant exporting,
converting, and hoping the coordinate systems matched.

In early 2026 that excuse went away — Parquet and Iceberg added native geometry types,
so spatial data can finally sit in the same lakehouse as everything else. But most teams
are still stuck in file-based GIS workflows, disconnected from the warehouse, because the
bridge tooling assumes a full GIS stack: GDAL installs, GeoPandas environments, sometimes
an entire GIS server.

## What geolake does

`geolake` is the smallest possible bridge. Point it at a shapefile, GeoJSON, GeoPackage,
or FlatGeobuf and it lands the data as valid **GeoParquet** that you can query — including
spatial predicates — in plain SQL, right next to the rest of your tables.

```bash
geolake load roads.shp roads.parquet
geolake query roads.parquet "SELECT name FROM t WHERE ST_Length(geom) > 1000"
```

No GeoPandas. No GDAL install. No GIS server. The only dependency is DuckDB, whose
spatial extension already knows how to read every major GIS format and write compliant
GeoParquet.

## Design decisions

- **One dependency, on purpose.** Every dependency dropped is an environment that can't
  break. DuckDB's spatial extension covers format reading, CRS handling, and spatial SQL
  in a single install, so everything else was removable.
- **GeoParquet as the destination, not an option.** The point is to get spatial data into
  the same columnar world as the rest of the stack — landing anywhere else just recreates
  the silo.
- **CLI-first.** `load` and `query` compose with shell pipelines and CI the way a library
  import can't.

## Where it fits

`geolake` is the on-ramp; [parqcheck](/projects/parqcheck/) is the guardrail. Load spatial
data into the lakehouse with one, validate it on every pipeline run with the other.
