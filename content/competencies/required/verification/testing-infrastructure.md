---
title: "Testing infrastructure"
weight: 2
description: "Identify relevant components from your development infrastructure (IDE, build, etc.) that you use to test your project."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## How have you automated your tests so that they both take “1-click” to run and run automatically as part of build validation. {#q1 .sqrl-question}

The suite runs through one command: `python -m unittest discover -s tests -v`. This provides a single entry point that could be assigned to an IDE button. We also have a github actions workflow that runs tests on every push. This was set up using Claude.



## Describe a specific occurrence in which your testing infrastructure saved you and/or your team work? {#q2 .sqrl-question}

The stale-statistics test is an example of the protection our testing suite offers, and it saved my work a couple times. The test itself creates a server without statistics and then checks to make sure that server's location is unavailable. It then adds a 20 ms measurement and checks that the location becomes fastest before changing the timestamp to an old date and then marking the server as unavailable again. This infrastructure saved me from allowing stale data to permeate into the UI. Due to the fact that our code was so modular and the database was finished well before the backend, there was never really live data until the very end of the project, but having a comprehensive testing suite really allowed me to ensure that when Leo made the connection between database and backend, it would be as smooth as possible. 
