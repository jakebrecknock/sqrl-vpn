---
title: "Medium-scale architecture"
weight: 2
description: "Choose one of the components of your project that you (co-)designed according to its architecture, e.g., front-end versus back-end."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What architectural pattern does your program employ? {#q1 .sqrl-question}

SQrL uses a client server architecture with a three tier backend. We have: the presentation tier - the Kotlin client app that the user actually interacts with, the application tier - originally writted in Rust, but transitioned to Go which handles the business logic, and the data tier - the SQLite database that holds all the persistent state data. 

Each layer is able to talk only to the tier next to it so that users aren't able to interact with our persistent state. As well as this, once a user connects, their data goes directly from device -> VPN server through WireGuard. This means that if our backend ever goes down (knock on wood) the connection would not go down and the users' browsing would not be leaked. 


Within the data tier, I used two smaller patterns:

- **Versioned migrations:** the schema is built from numbered SQL files (`0001_init.sql`, `0002_seed_locations.sql`) that are only ever added to, never edited, so every copy of the database can be brought up to date safely.
- **Views as a read API:** the backend reads from views like `location_status` and `connectable_servers` instead of joining the raw tables itself, so rules like "a server with stats older than 30 seconds is unavailable" live in one place.

## What components result from this pattern in your program? {#q2 .sqrl-question}

**Client App:** has a map of server locations with speed ratings, buttons and generated WireGuard keys per device so that the key doesn't leave

**Backend API:** handles the accounts and sign in tasks, picks the best server, and gives the app what is needs to connect to that server. Any query that touches user data is limited to the signed user for security. 

**Server Monitor:** is a background task that is in the backend to check the servers on some clock cycle to confirm latency, (total) load, and peer count. 

**Database:** has ten tables split into user side and server side plus 4 views and triggers that enforce rules (like the device limit). 

**Servers:** are WireGuard endpoints that enforce the rules. 



## What technologies and/or libraries make-up each of the components? {#q3 .sqrl-question}

<!-- Your answer to question 3 -->

**Client App:** Kotlin

**Backend API and Server Monitor:** Go

**Database:** SQLite 3.37+ (STRICT tables, WAL mode, triggers, views, and generated columns) and versioned SQL migrations

**Security:** Argon2id, SHA-256, XChaCha-Poly135

**Servers:** WireGuard
