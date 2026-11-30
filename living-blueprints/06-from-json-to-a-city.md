# From JSON to a city

*Living Blueprints, part 6 of 6*

The files are only half of it. Their value arrives when something **reads** them.

## Extract

Because every file is typed, the repository's whole map is metadata you can query without a database: every open decision and who it waits on, every operation that needs no sign-in, every state with no exit, every requirement with no feature. A few lines of script, or an agent, answer questions that would otherwise take a meeting.

## Visualize

The [Cyberspace explorer](https://cyberspace-explorer.com) reads the files straight from a repository (or from a VS Code workspace) and draws them:

- **Flat:** nested component plates, UML-style class cards, state machines with a start point and final states, deployment frames, use cases with branching alternatives, journeys left to right, and a card per capability, feature and decision. A part opens a panel with everything said about it, and its relationships are links.
- **Waiting:** one list of every open decision and blocker in the repository, with who they wait on.
- **Cyberspace:** the same views in 3D. A folder is a tower, a view is a floor, a part is a glass tower on the city floor. You walk to it, and the panel is the same one Flat shows.

Open the example and try it: **[Crumb in the explorer](https://cyberspace-explorer.com/?url=https://github.com/david-brandt-the-icelander/blogs/tree/main/living-blueprints/examples/crumb)**.

### A short tour of Crumb

1. **Start at the root.** The component diagram shows storefront, order API and notifier; the dashed boxes are outside services. The round badge on *Order API* opens its folder.
2. **Open `api`, state diagrams.** `Order` has six states. Hover `pay()` and read the guard. This is a business rule, in the one place it lives.
3. **Open the deployment diagram.** The edge platform is a frame around two Workers and a database. The SMS provider is dashed: it only exists *when the customer gave a number*.
4. **Open Waiting.** Three items: the baker's decision on cash payments, the baker's decision on the refund window, and a blocker on the SMS sender registration. Nothing else in the repository says that a person is holding up work.
5. **Switch to Cyberspace** and walk to the Order API.

## Start on Monday

1. Copy the skills and the validators into the repository (the [HASD repository](https://github.com/david-brandt-the-icelander/human-assisted-software-development) has both, with an install guide).
2. Put one paragraph in `AGENTS.md` saying that views and knowledge files live in `.dev` folders and change in the same commit as the code.
3. Ask the agent to assess the repository and write *only* what is clearly there: a folder file for each folder, a component diagram for the main one, a state diagram for each real state machine.
4. **Review the first set as a team.** This is where the domain experts earn their keep.
5. Let the vision, requirements and risks come from people. Let the agent draft and ask.
6. Add the validators to CI so a stale link fails the build.

## What this gets you

A map that is **cheap to make, loud when wrong, and rewarded when right**: the three things it never was. The diagrams stop being drawings to maintain and become a view of the repository itself.

*End of series. [Back to the index](README.md).*
