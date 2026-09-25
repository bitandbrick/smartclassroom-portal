---
title: "Subject-Wise Actual vs. Predicted Performance: The Dashboard That Answers KHDA's First Question"
pubDate: 2026-08-06
description: "Subject-Wise Actual vs. Predicted Performance: The Dashboard That Answers KHDA's First Question"
tags:
  - "khda"
  - "attainment"
  - "accountability"
  - "dashboards"
---

## Subject-Wise Actual vs. Predicted Performance: The Dashboard That Answers KHDA's First Question

Every KHDA inspection eventually arrives at the same question: did students perform the way the school said they would? Not in general — subject by subject. A whole-school average can look perfectly healthy while Math quietly underdelivers against its own predictions for three terms running, hidden behind a strong Science and English cohort.

## What it shows

This dashboard plots predicted grades against actual achieved grades, broken out per subject and per term. Each subject gets its own line (or bar pair): the prediction the teacher or system set at the start of the term, and the outcome recorded at the end of it. Term-on-term, the gap between the two lines is the story — not the grades themselves.

A subject that consistently underperforms its predictions points to either weak curriculum delivery, over-optimistic target-setting, or both. A subject that consistently *overperforms* predictions isn't automatically good news either — it can mean predictions were set too conservatively, which is its own calibration problem (more on that in our Assessment Calibration post).

## Why KHDA cares

Standard 4 (curriculum) and Standard 1 (attainment and progress) both hinge on this comparison. Inspectors aren't just looking for high grades — they're looking for evidence the school has an accurate, self-aware read on its own performance. A school that can show "we predicted this, we tracked the gap, we intervened in Term 2" is demonstrating exactly the kind of internal accountability loop the framework rewards.

## Building it on Frappe + Google Classroom

Google Classroom holds the raw formative and summative marks, tagged by grade category. Predicted grades typically live separately — sometimes in teacher gradebooks, sometimes set manually at term start. The practical build here:

- Sync actual results nightly from the Classroom API into a `Result` doctype, keyed by student, subject, and term
- Store predicted grades as their own record, linked to the same student-subject-term key
- Compute the actual-vs-predicted delta at report time rather than storing it statically, so re-grading or late entries don't leave stale numbers on the dashboard
- Roll individual student deltas up to a subject-level average, term-on-term

The subject becomes the unit of analysis, not the student — that's what separates this dashboard from a report card. It's the first place a head of department should look before a parent-teacher conference, and the first exhibit a school should have ready when an inspector asks "how do you know your predictions are accurate?"