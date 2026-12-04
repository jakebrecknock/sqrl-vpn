---
title: SQrL
description: The story of building the SQrL VPN
---

<!-- ============================================================
     The homepage. It reads like a route: each <section data-hop="..">
     below is one stop, and the list on the left side of wide screens
     ("traceroute") is built from them automatically.
     ============================================================ -->

{{< hero tagline="The story of building the SQrL VPN: what we made, how it works, and the competencies behind it." meta="CSC-324 · Grinnell College · 2026" >}}
<nav class="sqrl-contents" aria-labelledby="inside">
  <p class="sqrl-contents__label" id="inside">Inside the project</p>
  <ol>
    <li><a href="#what-is-sqrl"><code>#what-is-sqrl</code><b>What is SQrL?</b><span>A WireGuard VPN with safe one-click defaults, live speed ratings for every city, and power features for the people who want them.</span></a></li>
    <li><a href="tech/"><code>/tech</code><b>The Tech</b><span>A Kotlin app, a Go backend, a SQLite database and WireGuard tunnels, with tests running on every push.</span></a></li>
    <li><a href="competencies/"><code>/competencies</code><b>Competencies</b><span>Every course competency on its own page, with our answers and the evidence behind them.</span></a></li>
  </ol>
</nav>
{{< /hero >}}


<section class="sqrl-hop sqrl-hop--about" data-hop="01" data-hop-name="about-us">
<div class="sqrl-hop__inner sqrl-about">

<p class="sqrl-hop__tag">Who we are</p>

## About Us {#about-us .sqrl-section-title}

<!-- ============================================================
     WRITE YOUR "ABOUT US" SECTION HERE.
     Replace the placeholder paragraph below with your own text.
     Regular Markdown works: **bold**, _italics_, [links](https://...), lists.
     ============================================================ -->

_This VPN was a part of a Grinnell College CSC course (CSC-324). The actual product has been coded by three of the student in said class: Alex Cyphers, Jake Brecknock, and Leo Goldman. All three of us are computer science majors at Grinnell with specialties in unique fields. I was in charge of the data base, Alex handled the UI, and Leo was the primary backend Go developer. Feel free to check out some more of my work or reach out via my [personal site](https://jakebrecknock.com)_

<ul class="sqrl-crew" aria-label="Who built what">
  <li><b>Alex Cyphers</b><span>App &amp; UI</span><code>Kotlin</code></li>
  <li><b>Jake Brecknock</b><span>Database</span><code>SQLite</code></li>
  <li><b>Leo Goldman</b><span>Backend</span><code>Go</code></li>
</ul>

</div>
</section>


<section class="sqrl-hop sqrl-hop--what" id="what-is-sqrl" data-hop="02" data-hop-name="what-is-sqrl">
<div class="sqrl-hop__inner">

<div class="sqrl-what__intro">
<p class="sqrl-hop__tag">What is SQrL?</p>
<h2 class="sqrl-section-title">A VPN that’s simple by default and powerful when you need it</h2>
<p class="sqrl-lede">SQrL is a VPN built by three Grinnell College computer science students for CSC-324. It sends your internet traffic through an encrypted WireGuard tunnel to one of our servers, so the sites you visit see the server’s location instead of yours, and the network you’re on, like café or dorm Wi-Fi, can’t read what you’re doing.</p>
<p>We started by interviewing people who already use VPNs. We kept hearing the same complaints: streaming sites block well-known VPN servers, the apps are confusing the first time you open them, the useful features sit behind a paywall, and some, like port forwarding for torrenting, are missing entirely. SQrL is our answer to those complaints.</p>
</div>

<p class="sqrl-map-intro">Try it: pick a city on the map or in the list.</p>

{{< server-map >}}

<dl class="sqrl-spec">
  <div class="sqrl-spec__row">
    <dt>One click, safe defaults</dt>
    <dd>Every privacy protection is on out of the box: the kill switch, DNS leak protection and IPv6 leak protection. Anything that could break your connection stays off until you turn it on.</dd>
  </div>
  <div class="sqrl-spec__row">
    <dt>Speed you can read</dt>
    <dd>Instead of raw milliseconds, each city is rated fastest, fast, slow or slowest, based on live server data that is never more than 30 seconds old.</dd>
  </div>
  <div class="sqrl-spec__row">
    <dt>Power features built in</dt>
    <dd>Port forwarding, split tunneling and DNS filtering for ads, trackers and malware are all there, tucked into an advanced section so they never get in a beginner’s way.</dd>
  </div>
  <div class="sqrl-spec__row">
    <dt>Private by design</dt>
    <dd>There is no table for browsing history. Connection details are wiped when you disconnect, passwords are hashed with Argon2id, and server keys are only ever stored encrypted.</dd>
  </div>
</dl>

<ul class="sqrl-readout" aria-label="SQrL in numbers">
  <li><b>9</b><span>server locations</span></li>
  <li><b>35</b><span>database tests on every push</span></li>
  <li><b>30 s</b><span>max age of live speed data</span></li>
  <li><b>0</b><span>browsing logs kept</span></li>
</ul>

</div>
</section>


<section class="sqrl-hop sqrl-hop--comp" id="competencies" data-hop="03" data-hop-name="competencies">
<div class="sqrl-hop__inner">

<p class="sqrl-hop__tag">Portfolio</p>
<h2 class="sqrl-section-title">Competencies</h2>
<p class="sqrl-lede">Each competency has its own page with its questions. Filter the list, then open one.</p>

{{< competency-table >}}

<p class="sqrl-more"><a class="sqrl-btn" href="competencies/">Open the competencies section</a></p>

</div>
</section>
