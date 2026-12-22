---
title: Choose a concurrency model
weight: 2
summary: Predict which work can overlap before choosing between virtual threads and an event loop.
topics: [Concurrency]
steps:
  - source: posts/day95-part1.md
    goal: Draw the boundary between submitting work and running it.
  - source: posts/day96-part2.md
    goal: Mark the state shared between requests and choose a coordination mechanism.
  - source: posts/day97-part3.md
    goal: Decide how many requests may wait for a scarce resource.
  - source: posts/day-98.md
    goal: Identify when blocking can occupy a carrier on your JDK.
  - source: posts/day99.md
    goal: Predict the bottleneck in each server before comparing one local run.
checklist:
  - Record the JDK, machine, client count, elapsed times and any errors. Did the slower server match your prediction?
  - Explain which requests could overlap while waiting. What would happen if both implementations used the same nonblocking timer?
  - Choose a design for your service and name one change in CPU availability, downstream latency or connection limits that could reverse your decision.
---

## Local comparison

Use JDK 21 or later and Python 3 on a development machine. Read [the two handlers at revision 890f9d0](https://github.com/dhrubo55/virtual-thread-eventloop-test/tree/890f9d0/src/main/java/org/example). One sleeps for 10 ms on a virtual thread. The other spends that interval spinning on the only selector thread. Which one can accept more work during that interval?

In a disposable checkout of that revision, change `new InetSocketAddress(PORT)` in each server to `new InetSocketAddress("127.0.0.1", PORT)` to keep the experiment local. From the project root, compile once and start each class in its own terminal.

```sh
javac -d out src/main/java/org/example/EventLoopHttpServer.java src/main/java/org/example/VirtualThreadsHttpServer.java
java -cp out org.example.VirtualThreadsHttpServer
java -cp out org.example.EventLoopHttpServer
```

Save the following as `compare.py` and run `python compare.py`. Each port gets one warmup request followed by 40 requests from four workers. Stop both servers with Ctrl+C when finished.

```python
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPConnection
from time import perf_counter

def request(port):
    conn = HTTPConnection("127.0.0.1", port, timeout=5)
    try:
        conn.request("GET", "/", headers={"Connection": "close"})
        response = conn.getresponse()
        response.read()
        assert response.status == 200
    finally:
        conn.close()

for port in (8080, 8081):
    request(port)
    with ThreadPoolExecutor(max_workers=4) as clients:
        start = perf_counter()
        list(clients.map(request, [port] * 40))
        print(port, round(perf_counter() - start, 3), "seconds")
```

This compares two specific handlers including connection setup. The public repository lacks the original four-phase runner. One short run cannot isolate the scheduling model or verify the peak rates in Day 99.
