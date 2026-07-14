Stage 1 — Redesign the Milestones Module

The goal of this stage is to transform the current placeholder Milestones page into a real Agile Sprint planning module for Capstonic.

Context

In Capstonic, a Milestone represents an entire Sprint, not a single task.

Each milestone groups multiple issues that together achieve one sprint objective.

Think of it exactly like GitHub Milestones.

A milestone has:

Name
Description
Sprint Goal
Start Date
Due Date
Status
Progress
Number of Issues
Completed Issues

Progress is calculated automatically from the issues assigned to that milestone.

Do not manually edit the progress.

Replace the existing seed data

Replace the placeholder milestone data with the following Capstone roadmap.

Week 0 — Handover

Purpose

Understand the existing project before making changes.

Sprint Goal

Successfully take over the project.

Deliverables:

Run the project
Understand architecture
Understand database
Review existing code
Project runs successfully
Week 1 — Analysis & Planning

Purpose

Plan the development work.

Sprint Goal:

Understand the project
Brainstorm features
Divide work into sprints
Prepare development plan

Deliverables:

Development Plan
Feature List
First Feature Started
Week 2 — Sprint 1

Focus:

Core Improvements

Deliverables:

Complete Sprint 1 features
Demo
Week 3 — Sprint 2

Focus:

New Features

Deliverables:

Complete Sprint 2
Demo
Week 4 — Sprint 3

Focus:

Polishing & Testing

Deliverables:

Bug fixes
Performance improvements
Documentation
Final Demo
Milestone Cards

Each milestone card should display:

Sprint Number
Sprint Name
Sprint Goal
Date Range
Progress Bar
Completed Issues / Total Issues
Status Badge
Team Assigned (optional)

The page should look similar to GitHub Milestones but adapted to a modern SaaS dashboard.

Do not redesign the sidebar or navigation.

Stop here.

Do not continue until I approve Stage 1.

Stage 2 — Connect Issues to Milestones

Now that milestones exist, every issue should optionally belong to one milestone.

When creating a new Issue:

Add a new field:

Milestone

Dropdown

Options are the milestones created in Stage 1.

Example:

No Milestone

Week 0 — Handover

Week 1 — Analysis & Planning

Week 2 — Sprint 1

Week 3 — Sprint 2

Week 4 — Sprint 3

The milestone is optional.

Issues without milestones should still work normally.

Stop here.

Wait for approval.