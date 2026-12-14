---
title: "Domain-specific architecture"
weight: 1
description: "Identify a portion of your codebase that you worked on that exemplifies domain-specific architecture."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What aspects of your software architecture arise because of the domain your program operates in or the technology it employs? {#q1 .sqrl-question}

The database separates user accounts, devices, VPN servers, and geographic locations. That structure reflects how WireGuard works. Each device is a separate peer with its own public keys and tunnel IP addr. A single location can contain several server endpoints. I also separated the latest server measurements from historical measurements because server selection needs current data. SQLite shapes how these pieces all fit together, and the schema uses views to expose selection rules and triggers to maintain statistics history when measurements are written. 



## What domain-specific/technology-specific problem does your architectural choices solve? {#q2 .sqrl-question}

A VPN needs to choose an endpoint that a device can connect to right now. A server might have the lowest recorded latency but already be full or reporting older data. If the application treated last measurements as current, it could recommend a server that no longer accepts connections. The database also needs to distinguish a device's stable identity from its temporary connection state so the application can show where the device is connected and clear that info when it disconnects. 



## How does your solution solve these issues? {#q3 .sqrl-question}

The `connectable_servers` view returns only active, healthy servers in enabled locations that have room for another peer and statistics no more than 30 seconds old. The `location_status` view then uses the list of eligible servers to summarize each location and display the stats we deemed important (latency, speed tier, load...). For device state, the schema requires `connected_server_id` and `connected_since` to be set or cleared together. If the user disconnects, both fields are cleared while the public key and tunnel address stay in place. 
