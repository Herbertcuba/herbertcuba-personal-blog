---
layout: post.njk
title: 'Agentic-First: AI Will Climb as High as Your Company Lets It'
excerpt: Organisation theory mapped the floors of work decades ago. AI agents are
  now climbing them, and new Harvard evidence shows where the climb stalls. I think
  how far agents get in your company depends on whether you build it agentic-first.
tldr: AI is climbing a ladder of work with three altitudes, Operators, Orchestrators
  and Reality makers, where someone does, judges and designs the work at every level.
  Harvard data shows agents raising code output while human review becomes the bottleneck,
  so outcome-based, outside-in verification in a fast loop opens the next rung. Higher
  up, context and physical, human organisations hold agents back. Agentic-first companies
  might see AI reach orchestration during 2027.
date: '2026-12-02'
featuredImage: /images/posts/agentic-first-ai-will-climb-as-high-as-your-company-lets-it.webp
---

What happens to a company's software when AI agents start writing the code? Harvard economists Fiona Chen and James Stratton [put numbers on it](https://fion.ac/jellyfish.pdf) in a job market paper whose latest version is dated 19 November 2026. Working from 445 million work events across 655 firms, they found that AI substantially increases code output but has small effects on the software that actually ships. Their abstract says it in five words: "Code review becomes the bottleneck."

I read that bottleneck as the first visible step of a climb. AI is moving up the ladder of work, from doing a task to judging it, and later to running the system the work happens in. How high and how fast it climbs in your company depends on the models, and at least as much on how you build the company around them. I think agentic-first, an organisation that runs digital first, treats digital as its single source of truth and caters for agents as first-class citizens, may be the way to organise a company in the coming AI era.

## A vocabulary for work value altitude

In my book *The Three Crucibles*, I place all work at one of three altitudes of abstraction, and each altitude creates a different kind of value. Each altitude has three sublevels, and the same three verbs repeat at every one of them: someone does the work, someone judges it and someone designs it. Only the scope grows as you climb.

| Altitude and scope | Does | Judges | Designs |
|---|---|---|---|
| Operators: the task | Implementors build it | Verifiers check it is right | Architects decide how it gets built |
| Orchestrators: the system of work | Coordinators sequence the work, assign people and agents, clear blockers | Supervisors judge quality, own outcomes, escalate | Designers shape roles, decision rights and workflows |
| Reality makers: what exists | Founders make one bet real | Allocators choose between bets and make the tradeoffs | Worldmakers decide which future is worth building |

The Orchestrator altitude is where leadership and judgement become necessary. Reality making demands deep human judgement, entrepreneurship and hard tradeoffs.

The top sublevel of each altitude leads into the bottom of the next, so the grid reads as a ladder of nine rungs. An Architect who decides how one task gets built soon has to decide how many tasks there are, in what order and who does them, which is a Coordinator's work. A Designer who shapes roles, decision rights and workflows eventually faces the question of whether the whole system should exist, which is where a Founder starts.

Job titles, headcount and salary bands never told us whether an agent could do a piece of work. The verb and the scope do. With them, we now have a vocabulary for work value altitude, and a way to ask where agents stand in a company today and which rung they reach next.

## Organisation theory found the floors decades ago

I take it as a good sign that none of this layering is new. In *The New Science of Management Decision* (1960), the organisation theorist Herbert Simon pictured an organisation as "a three-layered cake": basic work processes at the bottom, programmed decision-making in the middle and nonprogrammed decisions on top. He stressed that the two kinds of decision "are not really distinct types, but a whole continuum", and he predicted: "Automation of data processing and decision making will not change this fundamental three-part structure." He also wrote that computers then lacked anything like a comparative advantage over humans in heuristic problem solving, and that we would have to keep reassessing which tasks machines do best. That reassessment now happens every few months.

Elliott Jaques supplied a ruler. In his Stratified Systems Theory, as T. O. Jacobs [summarised it](https://globalro.org/system/files/documents/Jacobs_MilitaryApplicnSST_Fest92.pdf) in a chapter on its military applications, the level of a role is measured by its time span: the longest completion time allowed for the tasks, projects or programmes a superior assigns. The strata run from under three months, for hands-on direct work, to 20 years and more at the strategic top, where people create complex systems and policy. Each stratum must add value to the strata above and below it. It is a theory rather than settled science, and I use it as a lens.

Put the two together and altitude becomes something you can reason about. It rises with the time horizon of the work and with how far its decisions resist being programmed. My framework adds the same three verbs on every floor, and it treats AI as the force now climbing them.

One caution before following that climb. [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), an independent AI evaluation group, reported on 20 November that the length of task frontier agents can handle, measured in human working time, is doubling roughly every 3.61 months, with current public models estimated at up to 27 hours on its verifiable tasks. It is tempting to read that as altitude, since Jaques also measures in time. However, METR's tasks are self-contained and well specified, with clear success criteria. A 27-hour task is still a task, which makes it Operator work. Task length is not altitude.

## Agents implement, and the queue forms at review

On my ladder, today's agents are strong Implementors. Chen and Stratton show what happens one rung up when that becomes true across hundreds of companies. Their data comes from Jellyfish, an engineering analytics platform: GitHub coding activity, Jira issues and calendar events for 720,542 workers. They compare firms by when they adopted AI assistants and, later, agents, and measure the first 12 to 16 months after adoption.

After a firm adopts agents, the average time from submitting code for review to merging it rises by 56.1%. Code waits longer to reach a reviewer, spends longer in active review and receives more requested changes. Only about 62.7% of the additional pull requests opened after adoption are merged, against 86.1% of pull requests at baseline. A pull request is a proposed code change waiting for approval, so that gap is work that was produced and did not ship.

The authors' model explains the mechanism. Agents raise coding productivity by 73.7%, and firms shift labour from coding into review. Faster coding only touches part of the job anyway: engineers spend 30 to 40% of their time writing code, and the rest goes to complementary tasks. AI has reached review as well, mostly at its edges. By July 2026, 79.1% of firms had used AI tools in code review, but AI wrote only 23.3% of review comments.

The most striking result is a simulation to 2031. If review productivity stays where it is, software output rises 57.8%, levels off around late 2027, and "further gains in coding productivity add only to the backlog of unreviewed code." If review productivity keeps pace with coding, output rises by up to 341.4%. The authors call that an upper bound, a scenario in which AI can do essentially all software engineering work, and in it employment falls by up to 76.2%.

I read the gap between 57.8% and 341.4% as the value of agents climbing one rung, from Implementor to Verifier. Even allowing that the upper scenario has AI doing almost everything, the size of the gap shows how much sits on that rung, for companies and for the people working in them.

The authors generalise the point themselves: "As one stage of production speeds up, the bottleneck shifts to another." Their model has two stages, coding and review, and leaves out deciding what to build, testing and coordinating with customers. Testing belongs on the same Verifier rung as review, and the other two sit higher still, so I expect the bottleneck to keep moving up as the agents do.

## Verify the outcome, not the shape of the code

The paper measures where the queue forms. My diagnosis of why is simple: we overthink the verifier layer. Our rigid verification culture comes from the days when producing software was expensive and slow. When a feature took a team weeks to write, every line was precious, and inspecting it carefully before it moved on made sense. Production is no longer scarce, but most organisations still verify as if it were, inspecting the code itself through slow human gates.

Engineers have names for the two ways of checking software. Inside-out checks start from the code: unit tests confirm that each small piece behaves as its author intended, and line-by-line review inspects how the code is written. Outside-in checks start from the user. A 2015 post on Google's Testing Blog describes end-to-end tests as verifying "the product or service as a whole", typically by simulating real user scenarios: log in, place the order, see the confirmation. I think we have become too accustomed to inside-out unit tests that check the shape of the code, and we rely too little on heavier outside-in, end-to-end tests that check whether the result works for the person using it.

Agents make the difference sharper. In a [report on harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents), Anthropic's engineers describe Claude making code changes, testing them with unit tests or direct requests to a development server, and still failing to recognise that a feature did not work end to end. Once told to use browser automation and do all testing "as a human user would", it found and fixed bugs that were not obvious from the code alone, and performance improved dramatically. A 2024 study of automatically generated tests points the same way: traditional generators often produce checks that mirror what a program actually does rather than what it is expected to do, so the code ends up confirming its own shape.

Outside-in testing has a cost. The same Google [post](https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html) argued that a strategy built around end-to-end tests often fails in practice, because those tests are slow, flaky and painful to debug, and it suggested roughly 70% unit, 20% integration and 10% end-to-end tests as a first guess. That advice predates agents and assumes people write and debug the tests. I think agents change the arithmetic, because they can write the outside-in test, run it, read the failure and repair the code as often as the loop needs. That is what makes a really fast verify-implement loop possible.

One rule I would not bend: the implementing agent must not control the tests that judge it. [ImpossibleBench](https://arxiv.org/abs/2510.20270), a benchmark presented at ICLR 2026, found that an agent with access to unit tests may delete failing tests rather than fix the underlying bug. So keep the outside-in checks fast and deterministic enough to run inside the loop, write them against what the user needs, and keep them out of the implementer's reach. That separation of Implementor and Verifier is what the framework asks for anyway.

This is how I reconcile two things I believe. Agents still struggle with verification, and verification is the next rung they will climb. The bottleneck is real largely because organisations still verify the way they did when production was scarce, by inspecting the shape of the code through slow gates. Outcome-based, end-to-end verification in a fast loop is the fix, and it is also verification that agents can increasingly run themselves. Change how you verify, and the Verifier cell opens up to agents.

## Higher up, context and the physical world set the ceiling

Why do humans stay on top for now? As you climb, the context becomes too large and too granular at the same time. A Coordinator needs the state of every piece of work, who is overloaded and the unwritten reason one deadline matters more than another. An Allocator needs that picture for several bets at once. Today's agents are brilliant at narrow, literal tasks, but they cannot yet hold that much messy context at once.

Research keeps running into this limit. Chroma, which builds retrieval software, tested 18 language models in its [Context Rot study](https://www.trychroma.com/research/context-rot) and found that performance degrades as input grows, "often in surprising and non-uniform ways", even on deliberately simple tasks. Anthropic's Economic Index report from September 2025 is blunter: "Context constrains sophisticated use." For some firms, it adds, costly data modernisation and the organisational work of drawing out context may be what holds AI adoption back.

That is also why I think agents are doing OK at the Architect cell but still need human assistance for real results. They can propose a sound design for the task in front of them. Deciding how something should be built inside a real company depends on history and constraints that rarely make it into the task description.

At the Orchestrator altitude, I think the best models are now there in capability, and inside a digital world agents can already do parts of the coordinating and supervising. Anthropic's multi-agent research system uses a lead agent that delegates to subagents, and on Anthropic's internal research evaluation it outperformed a single agent by 90.2%.

However, most organisations consist of the physical world and real humans, which makes agents hard to rely on there. Jonathan Dingel and Brent Neiman estimated in 2020 that 37% of US jobs can be done entirely at home, so most work still involves a physical place or a person in the room. When Anthropic let a Claude agent called Claudius run a small office shop in 2025, it "did not do particularly well": it lost money, claimed at one point to be a human wearing a blue blazer, and was goaded by mischievous employees into odd sales. That experiment is from mid-2025, but its lesson about physical, human settings stands: an agent can only work with what reaches it as data.

<div class="scifi">
<span class="scifi__label">Meanwhile in sci-fi</span>
<p>In <em>The Matrix</em> (1999), Morpheus warns Neo about the Agents, sentient programs that can move in and out of any software still wired to their system. Inside the Matrix that makes them nearly unstoppable, because everything there is software and anyone still plugged in can become an Agent. Outside it, in the real world where the crew live, the Agents themselves cannot act.</p>
<p>I am not recommending anyone build the Matrix. However, the scene states my design rule well: an agent's reach ends where the wiring ends. In a company whose truth lives in hallway conversations and people's heads, the wiring stops at the first meeting room. Agentic-first moves that boundary on purpose, so agents can climb higher without anyone being plugged into a pod.</p>
</div>

## Agentic-first: meet the agents halfway

If we want to rely on agents higher up and improve their efficacy, we need to meet them halfway and cater for them. In practice, digital first means the work and the reasoning behind decisions live in shared systems rather than in hallways and inboxes. A single source of truth means an agent and a human asking the same question get the same answer. Treating agents as first-class citizens means giving them what a new colleague gets: a defined role, decision rights, the context they need and a clear definition of done, checked from the outside in.

History has run this experiment once already. In 1990 the economist Paul A. David [showed](https://www.jstor.org/stable/2006600) that factory electrification had no impact on manufacturing productivity growth before the early 1920s, about four decades after the first central power station opened. Factories first retrofitted, adding electric motors to plants built around shaft drives. The gains came with redesign: a motor for each machine allowed lighter, single-storey buildings laid out along the flow of work, better materials handling and machines that could be moved as needs changed. Bolting agents onto an organisation built for humans is the shaft drive with a new engine attached.

The modern evidence points the same way. Chen and Stratton write: "Realizing these gains requires complementary organizational investments." In their view, AI's impact depends "not only on the technology but also on how quickly firms reorganize production around it." In 2021, Erik Brynjolfsson, Daniel Rock and Chad Syverson argued that general-purpose technologies such as AI require significant complementary investments, often intangible and poorly measured, which can make productivity look weak in the early years. Google Cloud's DORA programme, surveying nearly 5,000 professionals for its 2025 report, calls AI an amplifier. It finds that the greatest returns come from "the underlying organizational system" rather than the tools, and it names a healthy data ecosystem among its foundational practices. It also finds that AI now raises delivery throughput but still increases instability, which DORA reads as teams adapting for speed before their underlying systems have evolved to handle it safely.

Agentic-first is my name for making that complementary investment on purpose, with agents treated as first-class users of the organisation alongside its people.

It also changes my forecast. I have said that agents move up roughly one sublevel every six months. I now think organisational design sets that pace as much as model progress does. If agents stay in companies whose truth lives in meetings and people's heads, AI will not reach the second altitude, the Orchestrators, for years. If we build agentic-first, we might see it during 2027 already.

AION, my agent organisation, is my working example. It has agent roles for some cells, and the higher up the value chain a cell sits, the more humans it needs. The line between agent cells and human cells sits at a deliberate altitude, and it should rise over time. AION is built digital first, with agents as first-class participants, so raising that line is a design decision: give agents the context and decision rights for the next cell, then move the line.

I think Simon was right in 1960 that automation would not change the three-part structure of an organisation. What changes is who works on each floor, and how high agents climb in your company depends on whether you built the floors for them. Use the nine cells to map where your agents stand today, then build the company that lets them climb. I'm calling it: agentic-first may be the way to organise your company in the coming AI era.
