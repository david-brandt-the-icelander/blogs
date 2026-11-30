# Why almost nobody did it

*Living Blueprints, part 4 of 6*

If the map is this useful, why did so few teams keep one? Not for lack of will. Every one of these reasons was rational.

**1. The payback was diffuse, the cost was local.** The developer who updates the diagram pays; the newcomer, the auditor and the next team receive. Nobody gets credit for the outage that did not happen because the arrow was right.

**2. The tools stored pictures.** A diagram drawn in a canvas tool is a drawing, not a fact. It cannot be checked against the code, diffed in review, queried or recombined. To update it you open another application, find the file, and nudge boxes.

**3. Nothing failed when it went stale.** Tests break; documents do not. A wrong diagram costs nothing until somebody trusts it, by which time its author has moved on.

**4. Truth lived in people's heads.** The honest answer to "is this still right?" was "ask Anna", and Anna was busy. The map held only what had been written down and survived to the next release.

**5. Nobody owned it.** Six roles contribute ([part 3](03-what-it-cost-the-old-way.md)), so in practice none does. Ownership by everyone is ownership by nobody.

**6. The format had no consumer.** If no tool reads the files, there is no reward for accuracy and no punishment for rot. Without a reader, a diagram is a gift, and gifts are optional.

**7. One diagram was asked to do everything.** The classic "architecture diagram" mixes structure, deployment, flow and intent in one poster. It is hard to draw, harder to update, and wrong in some corner on the day it is finished. It gets abandoned for a good reason.

**8. Heavy methods overshot.** Model-everything approaches promised precision and delivered process. The reaction, "just write good code", is understandable, and left the map to chance.

## What is common to all eight

The map was **expensive per update, invisible when wrong, and unrewarded when right.** Fix the first and the rest change shape. That is [the next post](05-the-agent-changes-the-arithmetic.md).
