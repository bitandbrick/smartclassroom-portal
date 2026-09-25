---
title: "One school, one database: why we never pool your data"
description: "Multi-tenant SaaS usually means shared infrastructure with logical separation. We chose the more expensive option instead, and here is why."
pubDate: "2026-09-14"
tags: ["security", "data-privacy", "architecture"]
heroImage: ""
---

The cheaper way to build software for many schools is one shared database with a school ID on every row, and a promise that every query filters by it correctly. It is a reasonable approach, used widely, and it works — right up until one query forgets the filter.

## The decision we made instead

Every school on Smart Classroom Portal runs on its own dedicated instance. Not a shared database with row-level separation — a genuinely separate instance, with its own data store. There is no query that could accidentally return another school's students, because there is no shared table for that query to reach across.

This costs more to operate than a single shared multi-tenant system. We think that cost is the right one to carry, rather than pass the risk of a filtering bug on to a school's student records.

## What this actually protects against

- A bug in our own code that forgets a school-ID filter, and returns rows it should not.
- A support request or a debugging session that accidentally surfaces data from the wrong school.
- Any scenario where "which school is this row for" is a question the system even has to answer, because the answer is always the same one.

Isolation by architecture is a stronger guarantee than isolation by policy. A policy can be misconfigured. A missing table cannot be queried by accident.

> The safest kind of data leak is the one that is structurally impossible, not the one that is merely against the rules.

## What this means alongside Google Workspace

The same principle carries into the Google Classroom integration. Each school authorises its own service account, scoped to its own Workspace domain. The portal never holds credentials that span multiple schools, and a sync run for one school has no path to another school's Classroom data, because it was never given the keys to look.

## What this means for your school

Your students' records — grades, attendance, personal details, everything — exist in a data store built for your school alone. Nothing about how the system is architected requires trusting a filter, a permission check, or a "this should never happen" comment in someone else's code. It simply is not possible to reach.