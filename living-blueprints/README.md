# Living Blueprints

A short series on a very old idea that finally got cheap: keeping a software system's diagrams, behaviour and intent written down, next to the code, accurate enough to trust.

Software teams have always known they *should* have a current map of what they built. Almost none do, because the map cost more than it paid back. With an agent in the loop the cost collapses, and a map that is kept as data, not as pictures, can be drawn, queried and walked through.

| # | Post | The question it answers |
| --- | --- | --- |
| 1 | [The map that keeps up](01-the-map-that-keeps-up.md) | What are we talking about, and why now? |
| 2 | [One question, one view](02-one-question-one-view.md) | What can such a map say, and what is each part worth? |
| 3 | [What it cost the old way](03-what-it-cost-the-old-way.md) | What did it take to make and keep, who had to be in the room, and who needed access? |
| 4 | [Why almost nobody did it](04-why-almost-nobody-did-it.md) | Why did good intentions keep losing? |
| 5 | [The agent changes the arithmetic](05-the-agent-changes-the-arithmetic.md) | What is different when an agent writes and updates them? |
| 6 | [From JSON to a city](06-from-json-to-a-city.md) | How is it extracted, visualized and started on Monday? |

## The example

Every post points at **Crumb**, a made-up bakery pre-order app, kept in [`examples/crumb`](examples/crumb/README.md). It has a small amount of fictional code and forty-odd view and knowledge files: four kinds of diagram, use cases, journeys, capabilities, features, operations, decisions, blockers, risks, a roadmap and more. Open it in the [Cyberspace explorer](https://cyberspace-explorer.com):

**[Open Crumb in the explorer](https://cyberspace-explorer.com/?url=https://github.com/david-brandt-the-icelander/blogs/tree/main/living-blueprints/examples/crumb)**

The files in the example are the ones the explorer reads; nothing is generated on the fly. Clone the repository and change one, and the picture changes.

## Where the tools come from

- The schemas and skills an agent follows: [human-assisted-software-development](https://github.com/david-brandt-the-icelander/human-assisted-software-development).
- The viewer: [cyberspace-explorer](https://github.com/david-brandt-the-icelander/cyberspace-explorer).
