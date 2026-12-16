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

The `connectable_servers` and `location_status` vies abstract away the logic for determining which servers are actually available at any given time and how their performance should appear to the user. Rather than requiring callers to repeatedly perform joins and filtering conditions, these views provide a consistent interface for retrieving eligible servers and summarizing their availability. 


## How does it mechanically achieve abstraction? {#q2 .sqrl-question}

`connectable_servers` joins the server, location, and current-statistics tables before filtering by server status, location availability, health, capacity, and statistics freshness. All of this is contained in one SQL view: 
`CREATE VIEW connectable_servers AS
SELECT s.id AS server_id,
       s.location_id,
       s.hostname,
       s.endpoint_host,
       s.endpoint_port,
       s.wg_public_key,
       st.latency_ms,
       st.load_percent,
       st.active_peers,
       s.max_peers
  FROM servers s
  JOIN locations l
    ON l.id = s.location_id AND l.enabled = 1
  JOIN server_stats_current st
    ON st.server_id = s.id
 WHERE s.status = 'active'
   AND st.healthy = 1
   AND st.updated_at >=
       strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-30 seconds')
   AND st.active_peers < s.max_peers;`
The backend can then query that without repeating the joins and conditions. `location_status` builds on that view by using SQL aggregation and CASE expressions to calculate the best latency. The abstraction there comes from `MIN` (lowest latency finder), `AVG` (average load), and `COUNT` (a count of eligible servers. A CASE expression then handles conversions (eg latency -> speed).



## What purpose does this abstraction serve in your larger program? {#q3 .sqrl-question}

These views give the backend a consistent interface for server selection and location reporting and they centralize eligibility and presentation rules which makes any future changes much easier to maintain. Once the database is fully integrated with the Go backend, it will be able to request suitable connection options without independently rebuilding the database's logic. 
