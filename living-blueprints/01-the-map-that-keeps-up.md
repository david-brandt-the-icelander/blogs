# The map that keeps up

*Living Blueprints, part 1 of 6*

Ask a new developer what they need on day one and the honest answer is a map. Which parts exist, which talk to which, what happens when a customer pays, what is waiting on a decision, and why it was built this way.

Every team has pieces of that map. A whiteboard photo from 2021. A wiki page with a diagram nobody dares edit. A README that was right for one release. The pieces disagree, and nobody knows which one to believe, so everybody falls back on the only source that is always true: the code. Reading code answers *what does this do*. It cannot answer *what was it for*, *what is planned*, *who is waiting on whom* or *which of these boxes is ours to change*.

## The idea

Keep the map as **small, typed files in the repository**, one folder at a time, written next to the code they describe:

- **Views of structure and behaviour**: a component diagram, a class diagram, a state machine, a deployment diagram, use cases, user journeys, capabilities, features, operations.
- **Knowledge about intent and work**: vision, requirements, decisions (taken, and still open), blockers, backlog, risks, contracts, runbooks, verification.
- **Actors**: the people and outside systems the views mention, written once and linked.

Each file follows a published schema, cites the source files it was read from, and changes in the same commit as the code. Because they are data and not pictures, a viewer can draw them, a script can check them and an agent can read them before touching the code.

## Why this is a good time

None of this is new. UML, C4 and architecture decision records all said some version of it. What changed is who does the typing. An agent can read a folder, write the file, check the schema and update it when the code moves, in minutes and without grumbling. The expensive part was always the *upkeep*, and upkeep is exactly what agents are good at.

## What you get for it

- **A newcomer reads in minutes what used to take weeks of asking.**
- **A reviewer sees the shape of a change**: a new arrow in a component diagram is hard to miss, and an unexplained one is a good question.
- **Waiting work becomes visible**: every open decision and blocker, who it waits on and what it holds up, on one page.
- **Agents start from the map**, not from a guess, and leave it better than they found it.

The rest of the series says what each file is worth, what this cost before, why teams gave up, and how to do it now. Everything is shown on **Crumb**, a fictional bakery app you can [open in the explorer](https://cyberspace-explorer.com/?url=https://github.com/david-brandt-the-icelander/blogs/tree/main/living-blueprints/examples/crumb) and click around in.

Next: [One question, one view](02-one-question-one-view.md).
