---
title: "Mastery Distribution: Why Your Average Grade Is Lying to You"
pubDate: 2026-08-06
description: "Mastery Distribution: Why Your Average Grade Is Lying to You"
tags:
  - "khda"
  - "mastery"
  - "attainment"
  - "analytics"
---

## Mastery Distribution: Why Your Average Grade Is Lying to You

A cohort average of 78% can describe two completely different schools. In one, most students cluster tightly around 75-80%. In the other, half the class scores above 90% and the rest sit below 60% — the average is identical, but one of those is a mastery problem hiding behind a healthy-looking number.

## What it shows

This dashboard drops the average entirely and shows the *distribution* — how many students fall into each mastery or attainment band (e.g., Below Expectations, Approaching, Meeting, Exceeding), per subject, per term. It's usually rendered as a stacked bar or a simple histogram, with each term's distribution placed side by side so shifts are visible at a glance.

The question it answers isn't "how are we doing on average" — it's "is the shape of our cohort improving, or just the mean?" A widening top band with a stagnant or growing bottom band is a very different story from a mean that ticks upward because a handful of high performers pulled it there.

## Why KHDA cares

Inspectors are explicitly trained to look past averages. Standard 1 asks about attainment for *different groups of students*, and a distribution view is the most direct way to show whether gains are broad-based or concentrated. A school reporting "attainment improved 3%" without being able to show where that 3% came from is exactly the kind of claim inspectors probe on.

This view also feeds directly into equity conversations — if the "Below Expectations" band is growing specifically among one subgroup, that's a finding, not just a data point.

## Building it on Frappe + Google Classroom

Google Classroom grades are typically raw scores or percentages, not mastery bands — so the mapping has to happen in the reporting layer, not at the source:

- Define mastery band thresholds per subject (they often differ — a 65% in a rigorous Math rubric isn't the same as a 65% elsewhere) as configurable values, not hardcoded cutoffs, so academic teams can adjust them without a code change
- At sync time or report time, bucket each `Result` record into its band based on the subject's threshold table
- Aggregate by subject and term to produce the distribution, keeping the underlying student-level records queryable so a leader can click into "who's in the bottom band" directly

Because this is a reporting-layer computation rather than a stored field, changing a threshold retroactively re-slices all historical terms instantly — useful when a school revises its mastery definitions and needs prior terms to reflect the new standard for a clean like-for-like comparison.