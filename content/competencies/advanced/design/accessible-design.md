---
title: "Accessible design"
weight: 2
description: "Identify a portion of the user interface that you designed."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## How does your design adhere to one or more of the principles of accessible design? {#q1 .sqrl-question}

When I used Claude to develop the initial interactive prototype for the application, I focused on making it accessible for all users, regardless of technical knowledge. One principle I focused heavily on was intuitive use which informed my decision to have a prominent connection button and a separate advanced settings tab. I also requested that the prototype made sure to default to the quickest connection. I also tried to prompt Claude to display perceptible information (ie latency in x ms -> matching color coded speed tier). Claude was also instructed to have customizable themes/color options and a list as well as a map for available servers. 

[Open the SQrL VPN app concept](https://claude.ai/code/artifact/38995759-7307-4d6d-8ccc-e7020914f504)

The prompting used to get that concept:

can you mockup some designs for a vpn app? We need the following features (a rough outline for right now):
*PROMPT 1*
UI
- Customizable theme
- Extremely simple UI
- Accessible but not scary advanced features setting
- Map
Sane Defaults
- Default to fastest connection
- Kill switch except for LAN
- Basic DNS setup
Complex Features
- Kill switch
- Port forwarding
- DNS filtering
- Connection statistics
  - server load, latency, encryption keys

*PROMPT 2*
- there is no need for settings to be in both the top right and bottom right corner of the app. keep it just in the bottom right
- the map doesn't actually show a map or outline (I like the options, but they should be working). 
- If I click the current connection location, it should open up a list of all of the available locations with latency underneath (show flags of country, and show fast, faster, slow, slower in some reasonable color gradient as a means of simplifying the latency for non-technical users).

*PROMPT 3*
I like the wording. Your map however still needs some work. some map features:
- Make it actually a map, currently it's just blobs
- You should be able to actually scroll/zoom in and out of the map and select a server to connect to based on that
- The button over the top actually covers the map which means you wouldn't be able to click places under it given your current setup. Make the button actually glassy, but still large and fun to click

## How did you use validation tools (if at all) to ensure that your design was accessible? {#q2 .sqrl-question}

I primarily used Claude's interactive artifact tool to develop and evaluate the accessibility of the product. After I had a working artifact, I manually reviewed it and then reprompted Claude (above). I also brought the design to my interviewee and let him try and posed some tasks (connect to the fastest server, pick a new server, change the theme of the app, try and navigate to port forwarding, etc). 
