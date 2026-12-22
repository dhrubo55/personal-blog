---
title: Investigate a Java memory leak
weight: 1
summary: Compare two heap dumps from the same workload and trace a retained object to its owner.
topics: ["JVM & Performance"]
steps:
  - source: posts/day-65-becoming-a-memory-plumber-a-tale-of-memory-leak-and-how-to-find-them.md
    goal: Identify which references keep objects reachable.
  - source: posts/day-60-generating-jvm-heap-dump-programmatically.md
    goal: Capture a heap dump from a local reproduction.
  - source: posts/day-68-becoming-a-memory-plumber-a-tale-of-memory-leak-and-how-to-find-them-part-3.md
    goal: Open the dump and follow one byte array back to its owner.
  - source: posts/day-67-becoming-a-memory-plumber-a-tale-of-memory-leak-and-how-to-find-them-part-1.md
    goal: Check which collection has no eviction rule and predict the effect of clearing it.
  - source: posts/day-63-alert-system-for-java-outofmemory-error.md
    goal: Choose an early warning signal and explain what would trigger an investigation.
checklist:
  - Run both versions below with the same JDK, heap limit and 64 allocations.
  - Find the static field Retention.cache in each dump and compare its size. Follow a retained byte array through the backing array to the list in the first run.
  - Explain why clearing the list changes reachability. A difference in total dump size alone cannot establish a leak.
  - For a real service, check whether the live set after collection keeps rising under comparable load. What legitimate cache growth might look the same?
---

Does a rising heap mean your service is leaking? Start with a collection you control. Predict what will still be reachable after the work finishes.

## Run a small experiment

Use a local HotSpot JDK 11 or later, an empty directory and a heap viewer such as VisualVM or Eclipse MAT. Keep dumps private. They can contain the full contents of application objects. Use only this synthetic workload.

Save this as `Retention.java`. Each run allocates 64 arrays of 64 KiB. Only the second run drops the references before asking HotSpot for a dump of live objects.

```java
import com.sun.management.HotSpotDiagnosticMXBean;
import java.lang.management.ManagementFactory;
import java.util.ArrayList;
import java.util.List;

class Retention {
    static final List<byte[]> cache = new ArrayList<>();

    public static void main(String[] args) throws Exception {
        for (int i = 0; i < 64; i++) {
            cache.add(new byte[64 * 1024]);
        }
        if (args[0].equals("clear")) cache.clear();
        System.out.println(cache.size());
        ManagementFactory.getPlatformMXBean(HotSpotDiagnosticMXBean.class)
            .dumpHeap(args[0] + ".hprof", true);
    }
}
```

```sh
javac Retention.java
java -Xmx64m Retention keep
java -Xmx64m Retention clear
```

Expect 64 and 0. Open `keep.hprof` and `clear.hprof` at the same point in the program. Use fresh filenames or an empty directory when repeating the experiment. HotSpot refuses to overwrite a dump.
