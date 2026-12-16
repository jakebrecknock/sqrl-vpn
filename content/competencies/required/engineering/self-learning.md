---
title: "Self-learning"
weight: 2
description: "Identify a portion of your tech tutorial that you developed."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## Describe the technology that the tutorial addresses and how it fits into your project. {#q1 .sqrl-question}

The tutorial covers SQLite, a SQL database that lives in a single file instead of running some separate server which means there is nothing to install or host. Our database is simply a file (sqrl.db) that our backend can open directly. 

The database stores the following:

- **Users/Devices:** accounts, each device's public wireguard key and tunnel address, and wheter or not the device is actually connected at any given point in time.
- **Settings:** one row for every user with their defaults that we predetermined.
- **Servers/Live Status:** the map locations, every available server, its encrypted key, and latency/latency load.

The file is currently read through the Python database tooling and provides persistent storage for the Go backend upon integration.


## Evaluate how useful the tool was in your work. What were its strengths and weaknesses, especially in comparison with other tools you have used. {#q2 .sqrl-question}

SQLite was a great fit for a project of our size for the following reasons:

- **Zero Setup:** anyone can create a working/test database with a single command, and GitHub actions can build one from scratch on every push.
- **Simple Testing:** the test suite runs against an in memory database, so all the tests finish exceptionally fast with no installs.
- **Rules:** all rules live in the data base (strict tables, check constraints, etc). This means the rules hold no matter what the backend does.
- **WAL mode:** the app is able to keep reading while the server monitor writes new stats.

SQLite did, however, have some drawbacks:

- **Row Security:** postgreSQL can stop one user from reading another, but, SQLite does not. This means our backend has to filter every query by the signed in user.
- **One Writer:** while only one person being able to write at a time is fine for us right now, if we scale we'd outgrow SQLite
- **Limited:** changing an existing column means creating a new table and copying the old stuff in which is slow.
- **No Built In Encryption:** server keys have to be encrypted by our code before being stored which is just more code susceptible to bugs.

Overall, the database is so easy to setup and test, that the pros outweigh the cons for now. If we end up scaling, the transition is an easy enough one and something that we have thought through. 


## Identify one particular sticking point to using this technology that you would want your team to know about when adopting the tool and how you resolved it. {#q3 .sqrl-question}

SQLite turns foreign keys off by default and the setting resets on every new connection. This made rules like deleting a user delete their devices or not deleting a server with somebody connected are just ignored unless every connection turns them on. In addition, 'PRAGMA foreign_keys' does nothing if it is run inside a transaction so it cannot just exist at the top of the file.

The resolution was that connections made through the Python tooling use the helper function `connect()` which turns foreign keys on before anything else is able to run. I would tell the team to never open the database file directly with your own connection code, and to go through the helper. 
