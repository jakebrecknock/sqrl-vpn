---
title: "Security"
weight: 2
description: "Run a threat model analysis on your project."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What is the “surface area” of your project, i.e., what are the potential points of interaction that users have with the system? {#q1 .sqrl-question}

The user facing interactions are sign in, device registration, settings changing, viewing servers, choosing locations, connecting, and configuring port forwarding. Each of these actions go through the backend and either read or change data in SQLite. As well as those, we have some points of internal interaction like the process that writes server health statistics.


## What are the possible threats against your project? State these threats in terms of actors/actions/attacks/assets/objectives? {#q2 .sqrl-question}

There are five main issues that I have been able to see thus far:
- **Credential theft:** Someone who obtains a database copy could target our passcode hashes, session-token hashes, or the WireGuard server keys. If successful, they would be able to gain access to accounts or VPN infrastructure. Spoofing is a big concern because users trust their VPN to be private and secure. I tried to mitigate any spoofing attempts by requiring the tables to need a unique WireGuard public key and tunnel IP for all registered devices. This serves to prevent multiple registered devices from sharing the same network identity. I also made sure that the servers table required unique hostnames and WireGuard public keys to allow the application to associate each server with [distinct cryptographic identies](https://blackhawk.sh/en/blog/best-practices-for-securing-sqlite/) (mainly from the link and Claude). WireGuard is also responsible for authenticating peers through their private keys, and our backend makes sure that each request comes from a registered user. 
- **Cross-account servers:** A signed in user could try and change another device's settings if the backend fails to check ownership. The schema also allows a token and its associated device to belong to different users. The user facing interactions are signing in, registering devices, connecting, and configuring port forwards. Each of these goes through the backend and either reads or writes to SQLite. Since multiple users can connect to the same server, the system had to be able to distinguish between individual devices and their account owners. The backend then has to be set up in a way such that the device belonging to an authenticated user must be verified rather than just trusting the device identifier. If this wasn't in place, a user could potentially manipulate another user's account connection state or impersonate a different device. This was hard to test because Claude (obviously) refused to attack the system, and I could not figure out how to get through our security - my search history of how to hack a homemade VPN surely raised some concerns, however.
- **Invalid connection state:** A faulty or compromised backend could write device records that violate connection rules or the device limit which would weaken endpoint selection.
- **Misleading server availability:** A failed monitor can leave old measurements behind while a compromised one could submit false ones. Either can make an unsuitable endpoint seem available.
- **Service disruption:** An abusive client could generate repeated login or connection requests to consume backend and database resources which would make the service less available to others. 



## Triage each threat, describing how you will handle the threat in your project (if any). {#q3 .sqrl-question}

I would break them into buckets of severity in the following way:
- **CRITICAL** -- credential or key theft. I would verify that the backend hashes passwords correctly, stores only digests of session tokens, and encrypts server private keys before writing them to SQLite. I would keep the master key separate from the database and restrict access to database files and backups.
- **HIGH** -- cross account access and invalid connection state. I would check ownership on every backend request involving user data, enforce that a token and its associated device belong to the same account, and I would extend the database rules to cover creation and ownership changes. The reason, this is not higher is simply because I could not create a situation to make this occur, but it would be critical if I had ever seen any way to make it happen.
- **HIGH** -- misleading server availability. The database does exclude measurements older than 30 seconds, and a test verifies that stale data makes a location unavailable. I would also restrict who can write statistics and and alert when monitoring uodates start.
- **MEDIUM** -- service disruption. I would prioritize rate limits for login and connection requests. Those conrtols still need to be verified in the backend. 
