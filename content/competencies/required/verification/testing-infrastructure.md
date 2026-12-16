---
title: "Testing infrastructure"
weight: 2
description: "Identify relevant components from your development infrastructure (IDE, build, etc.) that you use to test your project."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## How have you automated your tests so that they both take “1-click” to run and run automatically as part of build validation. {#q1 .sqrl-question}

The suite runs through one command: `python -m unittest discover -s tests -v`. This provides a single entry point that could be assigned to an IDE button. I also have a github actions workflow that runs tests on every pushes that modify `database/` or `.github/workflows/database-schema.yml`. This was set up using Claude.



## Describe a specific occurrence in which your testing infrastructure saved you and/or your team work? {#q2 .sqrl-question}

`def test_no_stats_or_stale_stats_means_unavailable(self):
    srv = add_server(self.db)
    self.assertEqual(self.tier()["speed_tier"], "unavailable")
    self.upsert(srv, 20)
    self.assertEqual(self.tier()["speed_tier"], "fastest")
    self.upsert(srv, 20, updated_at=OLD)
    self.assertEqual(self.tier()["speed_tier"], "unavailable")`
This test checks a server with no stats, fresh stats, and stale stats. It first checks that the location is unavailable, then adds a fresh 20 ms measurement and check that the speed tier registers that as "fastest". Finally, it replaces the timestamp with `OLD` and checks that the location becomes unavailable again. Changing the timestamp directly allowed me to test the stale data handling without waiting for the measurements to actually expire and without needing a working VPN server. This saved me on a few occasions because of the fact that I was waiting for the backend and server to be set up and would otherwise have been unable to see if code was working - essentially this just made the whole backend -> database connection slot together in one shot rather than extensive testing needing to be done at that join. 
