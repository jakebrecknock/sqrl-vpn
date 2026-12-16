---
title: "Evaluation"
weight: 4
description: "Identify relevant artifacts from the human-centered design process that address the following points."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## What was the design of your user study to evaluate your artifact? {#q1 .sqrl-question}

Our user study was to use the Claude created interactive model to run tests. I asked my users to do various tasks that started with connect to a server. The I asked for the user to change servers, then to change the settings. After running these tests I talked with my user to see if they noticed any obvious sticking points. 

*Quick note: I cannot find the actual heuristic evaluation document on the site, so my answers are based on a [heuristic evaluation tutorial](https://www.nngroup.com/articles/ten-usability-heuristics/) from nngroup. I use a rating system from 0 to 4 where: 0 = no issue, 1 = cosmetic issue, 2 = minor usability issue, 3 = major usability issue, 4 = usability catastrophe. If a question recieves any rating other than 0, I provided a solution. Questions for the study are here, and answers are in question 2* 

**Visibility of system status:** Is it immediately obvious whether the VPN is connected?
**System versus real world:** Does the interface use terminology that users with no technical knowledge can understand?
**User control and freedom:** Can users easily disconnect/switch servers?
**Consistency and standards:** Are buttons and terminology consistent?
**Error prevention:** Does the application prevent users from selecting unavailable servers or entering invalid data?
**Recognition versus recall:** Can users identify available servers and actions *WITHOUT* remembering instrcutions?
**Flexibility:** Can experienced users quickly connect to their desired settings? Does the service accommodate both new and experienced users?
**Aesthetic and minimalist design:** Are advanced settings separated from essential functionality?
**Helping users recognize errors:** When a connection fails, does the application clearly communicate that and provide actionable instructions?
**Help and documentation:** Can inexperienced users find instructions explaining how to connect to a VPN and configure settings?

## What were the results of this user study? {#q2 .sqrl-question}

The results of the study were fairly conclusive which was good. The user made it clear that the main priority was ease of access - users want to be able to connect quickly and do basic operations without having to think about it. The user also mentioned that having settings be visible can be confusing to users who just want the simple parts of a VPN.

To answer the above questions in order:
1. Yes, the large central button, text below that says connected or disconnected, and the button turning a green color when connected and grey when not make the users connection status very apparent. *RATING: 0*
2. Users with no technical knowledge will likely not be using the advanced settings, and the home page is similar to many other VPNs so there were no concerns raised here. *RATING: 0*
3. The connection and disconnection is very simple (press one button) and server switching is also apparent - either click around at one of the highlighted cities on the map or click the server under the connection button (when connected) to view other operational servers. *RATING: 0*
4. The buttons are very simple and their color scheme and shape remains largely consistent (the connection button is the only circular button to make clear that it is important). The interface follows the same UI standards as most VPNs that the team has experienced. *RATING: 0*
5. Anything unavailable is greyed out and unclickable with (for most buttons) a small explanation under. *RATING: 0*
6. Users should be able to figure out the VPN as if it was a new app every time due to our main goal of building the UI to be as simple as possible. *RATING: 0*
7. Any user can connect at the same speed, and the settings tab is plainly clear in the nav bar which makes setting adjustment for advanced users easy. Breaking the site into main homepage that allows all functionality with base settings, and the settings tab for the user that wants to tinker means that a user makes their own experience based on their comfort level with the application. *RATING: 0*
8. There is no clutter - see the prototype. Advanced settings and everything not explicitly needed to connect with one tap are hidden on other pages that the user can navigate to in the nav bar. *RATING: 0*
9. This is something that we had issues with and it was marked as an high priority issue in our review. If the user is disconnected, based on the prototype, they receive an immediate notification that tells them they are no longer connected and to try again. In practice, the database knows when somebody's connection falls off, but we would need another function that actually did something with that information. The solution here is just to create an alert that pulls from the database and tells the user they have been disconnected *RATING: 4*
10. There are no explicit docs for help in our final product. The assumption (and hope) is that we did enough to make the app simple enough to navigate that a user can figure everything out without help, and our app is standard enough that all settings or questions should be solvable with a quick Google search. *RATING: 2*


## What were the main points of future development that you took away from this activity? {#q3 .sqrl-question}

We opted for a big central connection button on the homepage of the app, we also opted for a tabular interface with settings and home to try and keep complicated settings out of the way for users who may be scared off by them. 
