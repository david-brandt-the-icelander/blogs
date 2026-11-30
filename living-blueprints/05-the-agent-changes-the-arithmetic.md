# The agent changes the arithmetic

*Living Blueprints, part 5 of 6*

Go back to the [eight reasons](04-why-almost-nobody-did-it.md). Most of them were about **cost per update**. An agent working in the repository changes that cost, and with it most of the rest.

## What the agent does

For each folder, the agent follows a short skill: *read the code, decide what this folder needs, write the file, cite the sources, validate it.* A change to the code is a change to the files, in the same commit. Concretely, on [Crumb](https://cyberspace-explorer.com/?url=https://github.com/david-brandt-the-icelander/blogs/tree/main/living-blueprints/examples/crumb):

1. A developer asks for a waitlist. The agent reads the `.dev` files of the `api` folder first: the state machine, the features, the open decisions.
2. It finds that `cash-on-collection` is an open decision, owned by the baker, that blocks the waitlist. It says so instead of guessing.
3. It writes the change, adds a transition to the `Order` state diagram, updates the `slot-capacity` feature, and moves the backlog item into a feature.
4. It runs the validators. They check shape and links, not truth.

## How it changes each reason

| Old problem | What is different |
| --- | --- |
| The cost was local, the payback diffuse | The cost is minutes of agent time, so it no longer has to be justified. |
| Tools stored pictures | Files are typed JSON with a schema. The picture is drawn *from* the data. |
| Nothing failed when stale | Validators fail on a broken link, a missing source or a state with no way out. A reviewer sees the diff. |
| Truth lived in heads | The agent reads the code each time and cites it. Claims say whether they are `source-verified`. |
| Nobody owned it | The folder owns its files, and the commit that changes the folder changes them. |
| No consumer | The next agent reads them before acting, and the explorer draws them, so accuracy is rewarded at once. |
| One diagram for everything | One question per file. |
| Heavy methods | No methodology; a skill and a schema. |

## Where the humans go

They move **from drawing to judging**:

- Reviewing the diff of a diagram is quicker than writing it, and catches things code review misses.
- **Decisions and blockers are the human part.** The agent can write *that a decision is open, between which options, and what it blocks*. Only the baker can close it.
- Domain experts correct the glossary and the vision, which agents cannot invent.

## What it does not fix

Be honest about the limits:

- **A schema-valid file is not a true file.** The validators prove shape and that cited paths exist. Truth still needs a reader checking the cited source, and the `evidenceStatus` field is how an unchecked claim says so.
- **Agents misread.** A wrong arrow looks as confident as a right one. Review is the control, and the cheap review is a visual one.
- **Intent cannot be extracted from code.** Vision, risks and requirements need a person to say them; the agent can only draft and ask.
- **Over-documenting is a failure too.** A file nobody reads is a cost. The rule "nothing is created empty, and a file is deleted when it stops applying" matters.

Next: [From JSON to a city](06-from-json-to-a-city.md).
