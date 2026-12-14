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

I had to end up doing a complete workaround in dev_seed.sql where WHERE true resolves the ambiguity in SQLites parsing between a join clause and ON CONFLICT in and INSERT ... SELECT statement. This was the major sticking point for my database and the actual technical issue that I was stuck on for the longest. I used claude to debug some different routes that I attempted before settling on the written solution.
