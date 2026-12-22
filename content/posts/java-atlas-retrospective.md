---
title: What does a line in the Java Learning Atlas mean?
date: 2026-12-22
draft: true
summary: A loop benchmark and a lesson about strings share two connections. Neither tells you which lesson to read first.
---

Why draw a graph of a series you can already read in order? A reader in the [Hacker News discussion](https://news.ycombinator.com/item?id=47996740) pointed out that the lines needed an explanation. Take [Day 6 on loop timings](/posts/java/100daysofjava/day6/) and [Day 7 on the string pool](/posts/java/100daysofjava/day7/). What would you need to learn about loops before reading about strings?

Nothing in those two connections makes Day 6 a prerequisite. Switch off **Sequence** and the posts still share a line. Both belong to JVM & Performance. Switch off **Topic links** too and that reason disappears. A third kind of line, **References**, lets you follow a link from one article to another.

## Two ways to check a connection

The [May 6 change](https://github.com/dhrubo55/personal-blog/commit/dc7030ef48b6eeb299c3b42d7467f0cff01c9de2) added an explanation and a topic index. Open **How to read the map** in the [Java Learning Atlas](/java/100daysofjava/graph/) for the key. The change addresses the question in the discussion. The diff alone cannot tell us which comment prompted each edit.

Hugo reads the day numbers, topics and Markdown links when it builds the site. It connects successive posts within a topic. That means a shared topic can put two experiments next to each other even when neither authoring order nor technical dependency would suggest studying them together.

The [override file](https://github.com/dhrubo55/personal-blog/blob/6ccae1b/data/java_graph_overrides.json) adds a particularly useful reference. It points from Day 69 on Java Microbenchmark Harness (JMH) back to Day 6. To check a performance claim, it makes sense to travel backwards through the series.

## A better map can still lead to a bad measurement

The same commit corrected Day 6. A single wall-clock timing can include compilation during one loop and leave the next loop running already compiled code. If nothing uses the result, the JVM may even eliminate the work. Warmup gives the runtime time to optimize. Repeated measurements across fresh JVMs show how much the result varies. The experiment also needs an observable result. The correction withdraws the original conclusion without naming a new winner.

## Can you use it without a mouse?

A tap selects a post on the canvas. The hover preview still relies on a pointer, and individual nodes have no tab stops. To open Day 6 or Day 7 by keyboard, follow the ordinary links under **Explore by topic**. With scripts disabled, use the fallback list at the bottom.

The next question needs a reader. After following a connection, can they say why it exists and choose a useful next experiment? Counting nodes or page views cannot answer that.
