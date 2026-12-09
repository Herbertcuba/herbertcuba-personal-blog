---
layout: post.njk
title: What Happens When Everyone Can Ship Software?
excerpt: Agents make it possible for anyone to ship software. I think that makes cybersecurity
  one of the most important disciplines of the coming years — and something everyone
  who builds needs to practise.
tldr: Recent infrastructure breaches and an unresolved encryption scare illustrate
  why cybersecurity fundamentals matter more as AI agents expand who can ship software.
  Five areas — systems boundaries, API authorization, identity management, infrastructure
  defaults and incident response — form the vocabulary for evaluating any deployed
  system. Security literacy and regular drills belong to everyone building software,
  not specialists alone.
date: '2026-12-09'
featuredImage: /images/drafts/9fedbf30e28e3b1f.webp
draft: true
permalink: /drafts/9fedbf30e28e3b1f/
eleventyExcludeFromCollections: true
theme: strategy-leadership
---

In November 2026, a flaw in open-source inference software let an intruder access NEAR AI's infrastructure and download account details. Days later, ransomware halted production at Osaki Electric. Then Anthropic and OpenAI jointly reported that unreleased models had found mathematical weaknesses in internet cryptography — without naming the affected algorithms. The U.S. government urged faster post-quantum migration while assessing no immediate widespread threat.

Who is responsible for the basics when machines write more of the code? I think cybersecurity will be one of the most important disciplines of the coming years. Agents make it possible for anyone to ship software — and that means security judgment can no longer be someone else's job.

## Know where trust changes

Follow data through the system. DNS resolves names, TCP carries bytes, TLS protects traffic in transit. Encryption keeps contents private; hashes fingerprint them; signatures tie data to a key. Threads share their process's memory, so privileged work needs its own process boundary. Threat modeling asks what could leak, change or go offline wherever trust changes. Least privilege and defense in depth mean that when one boundary fails, the next limits the damage.

## A valid token is not permission

A working API can return the right record to the wrong caller. Authentication proves identity; authorization checks whether that identity may act on this specific object. Validate inputs, parameterize queries and encode output so user data stays data. Protect sessions, reject forged requests, restrict outbound fetches, isolate uploads and rate-limit callers. Each defense addresses a different failure mode, and none substitutes for record-level permission checks.

## Agents aren't people — give them distinct credentials

For people, use phishing-resistant multifactor authentication, store salted hashes and throttle logins. For services and agents, issue short-lived credentials scoped by role and context — not your personal session. Keep secrets in a vault, rotate keys on schedule and revoke what you no longer use. Does every identity in your system — human or machine — have exactly the access it needs?

## Safe defaults scale with every deployment

An agent replicates a good infrastructure template as easily as a bad one. That's the opportunity: encode security into what gets deployed by default. Test configurations against policies for private storage, segmented networks and restricted access. Pair container namespaces with role permissions and network policies. Harden hosts, monitor behavior and prioritize patches by real exposure and exploitation evidence.

<div class="scifi">
<span class="scifi__label">Meanwhile in sci-fi</span>
<p>In <em>Jurassic Park</em> (1993), Dennis Nedry has the access to disable every security fence on the island because nobody scoped his permissions to what his job required. One insider, one broad credential, and the entire containment system fails at once. I'd pause the film at the moment his screen goes dark and ask the room: which of your systems would behave the same way if one account did something it was never meant to do?</p>
</div>

## Practice before the incident

Automate security checks on code, dependencies and running applications before release. Review generated changes against the access rules your team defined. Log activity across systems and give each alert a named owner who can judge severity and escalate. When something breaks, preserve evidence, reconstruct the timeline and fix what slowed the response.

If we're all putting software into the world, we all need some security literacy. I'd make security drills as regular as fire drills — with the people who ship the software in the room.
