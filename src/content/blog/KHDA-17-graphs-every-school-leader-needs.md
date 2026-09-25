---
title: "Whole-School Attainment Progression: The One Chart Every Other Dashboard in This Series Assumes Exists"
pubDate: 2026-08-06
description: "Whole-School Attainment Progression: The One Chart Every Other Dashboard in This Series Assumes Exists"
tags:
  - "khda"
  - "progression"
  - "whole-school"
  - "accountability"
---

## Whole-School Attainment Progression: The One Chart Every Other Dashboard in This Series Assumes Exists

Every dashboard in this series drills into a slice — a subject, a teacher, a subgroup, a single student. None of them replace the most basic chart a school needs: whole-school attainment, plotted term-on-term, as a single continuous line. It's the least sophisticated dashboard in this set, and also the one every leadership meeting, governor report, and inspection conversation eventually returns to as the starting reference point.

## What it shows

Aggregate attainment across the entire school, tracked term-on-term across as many years as the data supports, without slicing by subject, subgroup, or teacher. It's deliberately the simplest possible view — a single trend line (or a small number of them, split only by phase) — because its job isn't analytical depth, it's providing the shared reference point that every more detailed dashboard in this series exists to explain or qualify.

When someone asks "how is the school doing," this is the chart that answers first, before any of the other sixteen dashboards get pulled in to explain *why* the line moved the way it did.

## Why KHDA cares

Progression — not a single term's attainment, but the trend across terms and years — is the foundational evidence Standard 1 is built around. Inspectors don't evaluate a school on where it sits in one term; they evaluate whether it's improving, and improving consistently, over a sustained period. A school that can produce a clean, multi-year whole-school progression chart on demand is meeting the most basic evidentiary expectation of the entire framework — and, perhaps surprisingly, this is still the chart many schools struggle to produce cleanly, because it requires consistent data definitions held stable across several years of exports, spreadsheets, and system changes.

## Building it on Frappe + Google Classroom

- Aggregate every synced `Result` record to a single whole-school attainment percentage per term, using a consistent weighting methodology across subjects and phases that doesn't change year to year without an explicit, documented reason
- Because this chart's entire value lies in long-term consistency, protect the underlying calculation method from casual changes — a shift in how attainment is weighted or averaged, even a well-intentioned one, breaks the comparability of the whole historical trend line
- Keep every term's underlying data in the system indefinitely rather than archiving or discarding it after the term closes, since this dashboard's usefulness compounds with every additional term of history it retains

This is the dashboard to build first and touch least — everything else in this series adds nuance to the story it tells, but none of them replace it.