---
title: "Collaboration"
weight: 4
description: "Identify four different instances where you participated in collaborative work with your team as identified by specific commits, pull requests, and/or issue numbers on Github. These instances should not simply be “committing code” but situations that required back and forth with your peers, e.g., a substantial bug or a code review. You should have one instance each of (1) filing and/or resolving a bug, (2) filing a pull request, and (3) performing a code review of a pull request."
---



## Identify the work you did in each of these instances. {#q1 .sqrl-question}

1. **Resolving bugs - database auth (issue 9):** I worked with Leo and Alex to integrate my database with Leo's Go backend. Specifically we worked on connecting the authentication functionality of the backend to the database so that the user authentication could be performed using persistently stored account info. This required us to work across both of our components rather than continuing to develop them as separate entities.
2. **Filing a pull request - database integration:** Once the backend was complete, I opened a pull request to merge the database branch into the main branch of our repo. Throughout development, I had maintained the database in its own branch (as recommended) to allow myself room to develop and test extensively. Opening the pull request allowed us to review my work and then work through integrating the database into the larger project.
3. **Code review - server deployment:** The night before our MVP presentation, our team spent several hours working together to get an operational VPN server. My involvement was primarily reviewing Leo's server code in person and researching the best ways to get ourselves an operational server if our VM issues persisted. We ultimately settled on hosting though AWS (still currently hosted there... thanks IT).
4. **Branch management and merge resolution:** Throughout development, I also worked with the team to resolve issues associated with merging different components of the application. We ran into an issue where we merged outdated versions of code which created inconsistencies between components. We ultimately created an entirely new branch to resolve that issue and bring our code together.



## Describe the difficulties that necessitated communication with your peers in each instance. {#q2 .sqrl-question}

1. We developed separate components of the application and I was not incredibly familiar with Go, so we needed to figure out how we could adjust code for the smoothest fit. Leo had to understand my component and account information storage to get the parts to slot together.
2. Merging the database into the main branch was relatively simple, we had reviewed extensively so the sit down we had to ensure everything was up to date in main was a relatively quick meeting. Prior to the meeting, though, we had to ensure that our individual components meshed.
3. The difficulties with the server were particularly challenging because inter-team communication could really not get us anywhere. Reviewing the code together did, however, allow us to best select a server host.
4. Developing on different branches did occasionally end up with us working with different versions of the application with made it difficult at times to figure out if issues came from newly written code or outdated implementations from merges. Communication was necessary here to ensure that we were all up to date when it came to figuring out which versions of each component needed to be retained. 



## Did you encounter any difficulties in collaboration with team during these instances? If so, how did you resolve those difficulties? {#q3 .sqrl-question}

Due to the modular nature of the project, we didn't run into collaboration issues because we were all primarily focused on writing our code and only really worried about other parts when it came to the final connections.
