# Customer

Fictional example; not a real person.

**Kind:** person in a role
**Evidence:** `web/storefront.js` (`Storefront.placeOrder`), `docs/customer-guide.md` (Ordering for Saturday)

## What they want from the system

- To reserve Saturday bread without queueing ([use cases](../api/.dev/use-case.json), `place-order`; [journeys](../.dev/user-journey.json), `saturday-bread`).
- To be told when it is ready, and to get their money back if it never is ([features](../api/.dev/feature.json), `refund-before-ready`).

## How they reach it

The storefront in their own browser, on a phone or a laptop. There is no account: an order is known by its number, and by the phone number the customer chose to give.

## Not to be confused with

The [baker](baker.md), who sees the same orders from the other side and is the only one who can mark one ready.
