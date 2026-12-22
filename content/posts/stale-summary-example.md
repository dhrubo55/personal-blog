---
title: Can a completed summary already be stale?
date: 2026-12-22
format: til
topics: ["AI, Spring & Cloud"]
summary: A delayed Java result illustrates why completion and freshness need separate checks.
---

A transcript says “Cancel the order.” A summary starts processing that sentence. Before the result arrives, someone corrects the transcript to “Do not cancel the order.” The job finishes successfully. Which sentence does the summary describe?

Here is a small way to make that question testable. Give each edit a revision number and save the input revision when the work begins. Use a local variable for each number so you can see exactly when they diverge. The assignment to revision 2 stands in for the edit while the first job is running.

Save this as `SummaryCheck.java` and run `java SummaryCheck.java` on JDK 11 or later.

```java
class SummaryCheck {
    public static void main(String[] args) {
        int currentRevision = 1;
        int inputRevision = currentRevision;
        currentRevision = 2;

        String completed = "Cancel the order";
        boolean ready = completed != null;
        boolean current = ready && inputRevision == currentRevision;
        System.out.println("ready=" + ready + ", current=" + current);
        if (!ready || current) throw new AssertionError();
    }
}
```

Before running it, predict the two booleans. A result exists, so the first should be true. It describes revision 1 while the transcript is already at revision 2, so the second should be false.

The local run on OpenJDK 11 printed `ready=true, current=false`. The assertion passed. Move the edit below the comparison and the assertion should fail because both revisions still match at the instant of the check.

This synthetic example checks one ordering of events in one thread. An edit could still arrive between checking freshness and displaying the result. The example says nothing about how a production service coordinates those operations.
