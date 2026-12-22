---
title: Evaluate a Java AI workflow
weight: 3
summary: Trace a transcript edit through the outputs that depend on it.
topics: ["AI, Spring & Cloud"]
steps:
  - source: posts/day88.md
    goal: Separate the historical Gemini setup from the production requirements for retries and confidence checks.
  - source: posts/day-92-building-java-ai-agents-with-spring-ai-my-unicorn-rental-adventure.md
    goal: Identify which parts of the fictional rental workshop read stored context and which could trigger an action.
checklist:
  - List the summary, search chunks, embeddings and proposed tool action that depend on revision A. Which could still mislead someone?
  - Sketch a check that compares the source revision with B before displaying a result or approving an action. Decide how to handle an action already taken.
  - Point to one fact in the case study and one safeguard you proposed. What evidence would tell you whether the safeguard works?
---

## A revision on paper

Use a synthetic call. No credentials, recording or model access are needed.

1. Revision A reads “Cancel the order.” A summary, search index and proposed cancellation all use A.
2. Revision B restores a missed word. The customer said “Do **not** cancel the order.”
3. A delayed job returns a confident summary of A. Which revision should a reviewer see? Would a higher confidence score change your answer?

The [call intelligence case study](/case-studies/#production-call-intelligence) describes production transcription, retries and summaries that become stale after edits. The index, order and proposed action in this exercise are hypothetical. Day 92 uses a fictional workshop business. Neither source establishes that the production system takes those actions.
