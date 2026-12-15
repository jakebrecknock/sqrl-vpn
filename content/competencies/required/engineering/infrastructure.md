---
title: "Infrastructure"
weight: 1
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What development tools did you use through process to help write code and automate the build/deployment process? {#q1 .sqrl-question}

Git and GitHub were used for version control, SQLite and its tools for the database, I used VScode as my IDE, the python command-line tool written by Claude, and `unittest` for the 35 database tests. Github actions for the database means the testing is automated and every push or pull request that touches `database/` runs the tests. Every push to main builds the site and publishes it with no manual deploy step. AI development was used for site design, some UI inspo (the UI has since been overhauled), and in debugging and testing the database. 


## What is one specific problem (e.g., debugging and issue) that you encountered while writing code and how did your tools help or hinder your ability to address that problem? {#q2 .sqrl-question}

One instance where Claude helped me resolve an issue was in the development of the `dev_seed.sql` file. The file exists to populate the database with mock servers and statistics so that development and testing can occur without an operational server. The issue I was having was that when I combined `INSERT INTO ... SELECT` statements with an `ON CONFLICT ... DO UPDATE` clause. My intention was to make the seed file repeatable to allow existing server stats to be updated rather than duplicated. SQLite's parser was interpreting the `ON CONFLICT` clause as a continuation of the previous `JOIN` statement rather than an `UPSERT` operation. This was giving me a syntax error which I couldn't understand because the syntax was technically correct. I used Claude to debug this step and resolve the issue by adding a `WHERE true` clause between the `JOIN` and `ON CONFLICT` statements. The learning was that the condition needed to always evaluate to true in order to not change the selected data, but to actually separate the statements. The working solution is belopw:

`INSERT INTO server_stats_current
       (server_id, latency_ms, load_percent, active_peers, bandwidth_in_mbps, bandwidth_out_mbps, healthy)
SELECT sv.id, s.latency_ms, s.load_percent, s.peers, s.peers * 0.6, s.peers * 0.25, 1
  FROM s JOIN servers sv ON sv.hostname = s.hostname
 WHERE true   -- required: stops SQLite parsing "ON CONFLICT" as part of the JOIN
ON CONFLICT (server_id) DO UPDATE SET
       latency_ms         = excluded.latency_ms,
       load_percent       = excluded.load_percent,
       active_peers       = excluded.active_peers,
       bandwidth_in_mbps  = excluded.bandwidth_in_mbps,
       bandwidth_out_mbps = excluded.bandwidth_out_mbps,
       healthy            = excluded.healthy,
       updated_at         = strftime('%Y-%m-%dT%H:%M:%SZ', 'now');`


