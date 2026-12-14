---
title: "Testing technologies"
weight: 1
description: "Identify a portion of your test suite that utilizes advanced testing tools or techniques."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What advanced testing tool or technology did you employ in your code? {#q1 .sqrl-question}

I used unittest in Python and sqlite3 to run integration tests agains isolated, in memory, SQLite databases. Each test starts with a fresh database and applies the project's actual migrations so the tests use the same data the application relies on. I also used boundary-value testing for latency tiers and a fixed random seed to make the simulation repeatable. This whole testing suite was set up with Claude to ensure I covered as much as possible while using Python unit testing which I was unfamiliar with. 



## What did this tool/technology validate in your program? {#q2 .sqrl-question}

The tests verified that the database correctly interpreted all the server measurements. For example, they checked that 25ms is "fastest" and 26 would be "fast" and that a location would be marked "unavailable" when its measurements go stale. The simulator test verified that one update refreshed all ten seeded servers and kept their latency and load within the expected ranges. The data used was all simulation due to the issues we had with Grinnell's server - new, working servers can also be tested but we only have one because of the cost associated with running it. 


## How effective was it in this task? {#q3 .sqrl-question}

All 35 tests passed. The in-memory setup made it easy to check the edge cases without having a VPN server or waiting for a measurement to expire. For the stale test, I could set the timestamp manually to an old date and check the status immediately. This gives me a quick way to catch changes on accidentally available servers after monitoring stops. The test covers the databse's reported status, but a 30 second cutoff or live connection attempt would require a new set of tests as mentioned in question two. 



## In what contexts did you envision yourself utilizing this tool/technology in the future? {#q4 .sqrl-question}

I would use this approach when adding database migrations or changing rules around dceice limits or server capacity. Fresh database fixtures would let me check each case independently and boundary tests would let me verify the before, at, and after cutoff status. I would also used fixed random seeds to test future changes to the monitoring simulator so I could reproduce a failure with the same inputs. These were tests that I asked Claude about, but we decided that they were not required at the point of testing. 
