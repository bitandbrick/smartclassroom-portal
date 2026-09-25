---
title: "The one-way sync: why we never write back to Google Classroom"
description: "Smart Classroom Portal reads from Google Classroom and never writes to it. Here is the reasoning behind that rule, and what it protects."
pubDate: "2026-08-03"
tags: ["sync", "architecture", "trust"]
heroImage: ""
---

Every integration has to decide which system is in charge. For Smart Classroom Portal, the answer is fixed and permanent: Google Classroom is always right, and the portal never argues with it.

## Why direction matters more than speed

A two-way sync sounds convenient. Edit a grade in either system, and the other one catches up. In practice, it creates a question nobody wants to answer: if a teacher corrects a score in Classroom at the same moment an admin edits it in the portal, which value wins?

We removed the question by removing the possibility. The portal reads courses, rosters, and grades from Classroom. It never calls an API that would change anything on the Classroom side. There is no path for a portal edit to overwrite a teacher's gradebook, because there is no write path at all.

## What this rules out, on purpose

- No "quick fix" inside the portal for a wrong score. The fix happens in Classroom.
- No conflicting versions of the same assignment across two systems.
- No silent overwrite of a teacher's work by an admin, or the reverse.

Corrections still happen — teachers change grades all the time. They just happen at the source, and the portal picks them up on its next cycle.

## The three-state check behind every deletion

One-way sync still has to handle the case where something disappears. If an assignment is missing from the latest pull, there are three possible explanations, not one:

1. **It was genuinely deleted in Classroom.** Its grades should go too.
2. **The API call failed.** The assignment is still there; we just could not confirm it this cycle.
3. **The assignment is there, but the grade fetch for it failed.** Also unknown, not gone.

Only the first case triggers a delete. The other two leave the existing rows untouched until the next cycle can confirm one way or the other.

> A network hiccup should never look like a lost grade.

That distinction is the whole point of one-way sync. A system that can write back has to trust its own error handling perfectly, every time, or risk corrupting the source of truth. A system that only reads gets to be conservative: when in doubt, do nothing, and wait for a clean answer.

## What this means for your school

Teachers keep working in the tool they already know, the way they already use it. Nobody has to learn a second place to enter grades, and nobody has to remember which system is "correct" this week. If a number in the portal ever looks wrong, the fix is always the same one: correct it in Classroom, and give the next sync thirty minutes to catch up.