---
title: "Testing strategies"
weight: 1
description: "Identify a component of your project that you were responsible for testing."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## According to code coverage tools, what aspects of this component are covered with tests? {#q1 .sqrl-question}

My 35 unit tests cover 43% of the script and the e2e steps on GitHub Actions workflow runs brings the coverage up to 81%. 



## What kinds of tests are they? {#q2 .sqrl-question}

The tests are unit/integration tests and an e2e smoke test in CI. The 35 python tests are the unit tests which build a fresh, in-memory SQLite database before checking what is allowed and what has to be rejected. The e2e smoke tests are the GitHub Actions which build a full development database, simulates live stats, and then runs the integrity check.  


## For code that is not covered by tests, why did you not cover them? {#q3 .sqrl-question}

The 19% of code not covered by test is mainly error handling rather than core logic components. One such missing check is the minimum SQLite version. To test that I would need an older version of SQLite than the one CI installs
