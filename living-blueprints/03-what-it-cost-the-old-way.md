# What it cost the old way

*Living Blueprints, part 3 of 6*

Take any file from [part 2](02-one-question-one-view.md). In a traditional team, who wrote it, how long did it take, and what happened next?

## The cost of making one correctly

A good state diagram needs someone who has *read the code that implements the machine*, not someone who remembers it. A good deployment diagram needs the person who knows what actually runs, which is often not the person who owns the repository. A good decision record needs the people who argued. So making one correctly meant:

1. **Finding the right person**, usually a senior one, so the most expensive hours.
2. **Reading the sources**, because the memory of the code is already stale.
3. **Drawing it** in a tool that stores pictures, not facts.
4. **Reviewing it**, which needs someone who also knows the answer.
5. **Publishing it** somewhere findable: a wiki, a drive, a slide.

Call it an afternoon for a careful diagram and a day or more for a set of them. That is the *cheap* part.

## The cost of keeping it current

Every change to the code can make a diagram wrong, and nothing tells you which. The upkeep is a tax on every pull request, paid by the person least rewarded for paying it. When the tax is skipped, and it always is, the diagram does not fail loudly. It quietly becomes **a confident, outdated claim**, which is worse than no diagram, because people stop trusting all of them.

## Who has to collaborate

| Role | What they bring |
| --- | --- |
| **Developers** | The truth of the code and its sources. |
| **Architect or tech lead** | The boundaries, and which arrows are allowed. |
| **Product owner** | Vision, requirements, the order of the backlog, the answers to open decisions. |
| **Domain experts** (here, the baker) | What the glossary words mean; which rule is real. |
| **Operations or security** | What really runs, the runbooks, the contracts with outside systems. |
| **Testers** | The verification: what is checked and how. |

Six roles, none of whom has "keep the map" in their job description.

## Who needs access to read, and who to update

| | Read | Update |
| --- | --- | --- |
| Views of structure (components, classes, states, deployment) | Everyone, including new hires and reviewers | The developers who change that folder |
| Behaviour (use cases, features, operations) | Product, support, testers, security | Developers, checked by product |
| Intent (vision, requirements, glossary) | Everyone | Product owner, with domain experts |
| **Decisions and blockers** | Everyone, especially whoever is *waiting* | The one named in `waitingOn`, and only them |
| Runbooks, configuration, contracts | Operations, partner teams | Operations and the owning developers |
| Actors | Everyone | Whoever owns the persona |

The point of the table is that **reading is broad and writing is narrow, and the narrow part is spread across six roles.** That is why a wiki, where anyone can edit and nobody owns anything, decays, and a drive, where only a few can, goes stale.

Next: [Why almost nobody did it](04-why-almost-nobody-did-it.md).
