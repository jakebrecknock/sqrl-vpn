---
title: "Medium-scale abstraction"
weight: 1
description: "Choose a part of the project that you (co-)wrote that employs medium-scale abstraction."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What functionality does your code sample abstract away? {#q1 .sqrl-question}

The connectable_servers and location_status views abstract away the logic for determining which servers are actually available at any given time and how their performance should appear to users. Rather than repeated joins, callers query through these views for eligible servers. 



## How does it mechanically achieve abstraction? {#q2 .sqrl-question}

connectable_servers joins the server, location, and current-statistics tables before filtering by server status, location availability, health, capacity, and statistics freshness. Location_status builds on that view by using SQL aggregation and CASE expressions to calculate the best latency. 



## What purpose does this abstraction serve in your larger program? {#q3 .sqrl-question}

These views give the backend a consistent interface for server selection and location reporting and they centralize eligibility and presentation rules which makes any future changes much easier to maintain The backend can request suitable connection options without having to independently rebuild the database's filtering logic. 
