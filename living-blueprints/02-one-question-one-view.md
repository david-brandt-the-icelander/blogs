# One question, one view

*Living Blueprints, part 2 of 6*

The trick to a useful map is that each file answers **one question**. A diagram that tries to answer five becomes a poster. Here is the whole vocabulary, with what each piece is worth. Every row is shown on [Crumb](https://cyberspace-explorer.com/?url=https://github.com/david-brandt-the-icelander/blogs/tree/main/living-blueprints/examples/crumb).

## Drawn views

| View | The question | What it is worth |
| --- | --- | --- |
| **Component diagram** | What are the parts, and what depends on what? | Onboarding, impact analysis, the argument that ends with "that should not call this". Parts nest, and a part with its own diagram opens it. |
| **Class diagram** | What are the types and how do they relate? | Where to put a new behaviour; which implementation hides behind which interface. |
| **State diagram** | What states can this thing be in, and what moves it? | Catching the transition nobody wrote and the state nobody can leave. Crumb's `Order` has six states and six transitions, and the guards are where the rules live. |
| **Deployment diagram** | What runs where, and what is reached from outside? | Security review, incident response, the cost conversation. |
| **Use case** | How does someone reach a goal, step by step, and what if it goes wrong? | Tests, support scripts and acceptance criteria, with the failure branches written down. |
| **User journey** | What is the whole experience over time, across touchpoints? | Product conversations that cross team boundaries. |

## Written views

| View | The question | What it is worth |
| --- | --- | --- |
| **Capability** | What can this part do for someone, and who may ask? | A permission review without reading the controllers. |
| **Feature** | What behaviour does it offer, with what limits? | The line between "bug" and "that is how it works". |
| **Operation** | What can be called: route, command, job? | The honest API reference: authorization, result, what fails. |

## Knowledge files

| Group | Kinds | What it is worth |
| --- | --- | --- |
| Direction | vision, stakeholders, risks, roadmap | Why we exist and what could go wrong. |
| Requirements | requirements, quality requirements, glossary | What must be true, in words that are checkable; and what the words mean. |
| Work | backlog, plan, estimation, tasks, **decisions**, **blockers** | What is wanted, what is chosen, and, most useful of all, what is *waiting on someone*. |
| Structure | folder, contracts | Where a folder's responsibility ends, and what it has promised to others. |
| Verification | verification | How a behaviour is checked, linked to the real test. |
| Delivery | pipeline, delivery, versions | How it reaches production. |
| Operation | configuration, observability, runbooks, limitations, contacts | What to do at 3 a.m. |
| Reference | references | Where the long explanation lives. |

## What ties them together

Three habits make the pile a map:

1. **Sources.** Each file cites the files and symbols it was read from, so a reviewer can check a claim in one click.
2. **Links.** Views point at each other (a use case at its operations, a requirement at the feature that realizes it), so you can walk from "why" to "where".
3. **Honesty flags.** A record says whether it is `source-verified`, merely `documented`, or only `proposed`, so a plan never passes for a fact.

Not every folder needs every file. Nothing is created empty; a folder gets a file only when it has something of that kind to say.

Next: [What it cost the old way](03-what-it-cost-the-old-way.md).
