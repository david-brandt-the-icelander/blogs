# Baker

Fictional example; not a real person.

**Kind:** person in a role
**Evidence:** `api/server.js` (`/ready` and `/collect` routes), `api/orders.js` (`OrderService.markReady`)

## What they want from the system

- To know what to bake, and how many of each, before the morning ([journeys](../.dev/user-journey.json), `bakers-morning`).
- To mark an order ready and collected in one tap each ([operations](../api/.dev/operation.json), `mark-ready`, `collect-order`).

## How they reach it

A tablet on the counter, signed in with the shop's staff password. Only staff can call the ready and collect routes.

## Not to be confused with

The [customer](customer.md), who can place and cancel an order but never change its readiness.
