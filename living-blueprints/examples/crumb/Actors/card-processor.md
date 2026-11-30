# Card processor

Fictional example; not a real company.

**Kind:** external system
**Evidence:** `api/payments.js` (`CardPayments.charge`, `CardPayments.refund`)

## What they want from the system

- To receive one charge per order, safe to repeat, and one refund per refunded order ([contracts](../api/.dev/contracts.json), `charge-request`).

## How they reach it

Crumb calls them over HTTPS with the shop's secret key. They never call Crumb.

## Not to be confused with

The [SMS provider](sms-provider.md): both are paid services Crumb calls, for unrelated jobs.
