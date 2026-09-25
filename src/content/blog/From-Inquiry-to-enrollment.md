---
title: "From enquiry to enrolled: mapping the admissions pipeline"
description: "Admissions is one of the few workflows we deliberately did not automate end to end. Here is the pipeline, and why the last step stays a human decision."
pubDate: "2026-09-21"
tags: ["admissions", "workflow", "product-design"]
heroImage: ""
---

Most of Smart Classroom Portal is built to remove manual steps. Admissions is the one place we deliberately left several of them in, because the decisions along the way are not really data-entry problems — they are judgement calls a school should keep making itself.

## The five stages

A prospective family's journey through the system moves through five states: **New → Contacted → Assessment Scheduled → Offer Made → Enrolled** (or Closed, if it does not proceed). Staff move a record forward manually at every stage. Nothing advances a family's application on its own.

## Where automation earns its place

The parts we did automate are the parts with no judgement involved:

- The initial enquiry form on the school website writes directly into the pipeline, with basic validation and spam protection, so a family's first contact never depends on someone checking an inbox.
- A full application form — the longer one, with sibling details and documents — feeds the same pipeline without a second manual entry.
- **Sibling look-up** is handled for the family, not against them: as a parent fills in a sibling's name, the system searches existing enrolled students and offers to prefill only the basics — name, date of birth, current programme. Never contact details, never anything the family did not already have to volunteer themselves.

## Where we stopped, on purpose

Two things do not happen automatically, and will not:

**Creating the actual Student record.** An approved application does not spin up a live student account by itself. A staff member reviews it and creates the record at the Offer Made stage. That review is the moment someone actually looks at the file, not a step to optimise away.

**Enabling the family's access.** Even once a Student record exists, nothing in Google is provisioned automatically. Access is switched on deliberately, once, by a staff member who sends the enrollment link — which is where the next stage of the process, the parent's own secure form, begins.

> A pipeline that never asks a human to look is not efficient. It is just unattended.

## What this means for your school

Admissions staff get a system that removes the busywork — chasing enquiry forms, retyping sibling details, keeping a spreadsheet of who is where in the process — without removing them from the decisions that matter. Every enrolled student exists because a person at your school looked at the file and said yes.