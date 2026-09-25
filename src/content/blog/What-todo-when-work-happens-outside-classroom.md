---
title: "What to do when the work happens outside Classroom"
description: "Paper tests, oral exams, and one-off projects still need a place in the gradebook. Here is how external grades sit alongside Classroom without ever being confused for it."
pubDate: "2026-08-10"
tags: ["external-grades", "grading", "teacher-tools"]
heroImage: ""
---

Not every assessment happens on a screen. A Grade 4 oral reading check, a practical science exam, a paper-based midterm handed out because the internet at the testing centre cannot be trusted — none of these produce a Classroom submission, but all of them produce a score that belongs in the gradebook.

## Why not just type it into Classroom as a manual grade

Classroom does support manually entered grades with no submission attached. It works, technically. In practice, teachers who run a lot of non-digital assessment find it clutters the gradebook with entries that were never "assignments" in the first place, and it still requires opening Classroom, course by course, to enter each one.

A shared Google Sheet is often the more natural tool for this kind of work. Teachers already use sheets for offline scoring. Smart Classroom Portal reads that sheet directly, on demand, and writes the result into the same place Classroom grades live.

## The isolation rule

The one rule that makes this safe is simple: every external grade is tagged as external the moment it is imported. That tag is permanent and travels with the record.

Why it matters: Classroom sync includes a cleanup step that removes grades for assignments deleted in Classroom. Without a tag, an external grade could get caught in that cleanup by accident, since it was never a Classroom assignment to begin with. With the tag, the cleanup step simply skips every external row, every time. External grades are never touched by anything except another external import.

## What goes in the sheet

| Student Email | Assignment Name | Score | Category |
|---|---|---|---|
| alice@school.edu | Midterm Exam | 78 | Summative |
| bob@school.edu | Midterm Exam | 82 | Summative |
| carol@school.edu | Oral Reading Check | 91 | Formative |

Matching is by email, not name — names collide, especially in schools with siblings or common surnames. If a category is left blank, it defaults to Formative rather than failing the import.

> The gradebook should reflect how your teachers actually assess, not force every assessment through one workflow.

## What this means for your school

Teachers are not boxed into Classroom-only assessment. A paper exam, an oral defence, a group project marked with a rubric on paper — all of it lands in the same weighted grade calculation as everything synced automatically from Classroom, without a separate spreadsheet living outside the system and without a second manual re-entry step for admin staff.