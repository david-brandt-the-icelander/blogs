# SMS provider

Fictional example; not a real company.

**Kind:** external system
**Evidence:** `notifier/notifier.js` (`ReadyNotifier.sendText`)

## What they want from the system

- A short text and a phone number, only for customers who gave one ([features](../api/.dev/feature.json), `ready-text`).

## How they reach it

The [notifier](../notifier/.dev/folder.json) calls them over HTTPS. They never call Crumb.

## Not to be confused with

The [card processor](card-processor.md).
