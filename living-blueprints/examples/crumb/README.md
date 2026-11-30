# Crumb

A fictional pre-order app for a neighbourhood bakery, made up for the *Living Blueprints* blog series. It is small on purpose: three folders of code, a handful of external services, and enough going on to need every kind of view the [Cyberspace explorer](https://cyberspace-explorer.com) draws.

- `web/` is the storefront customers use to pick bread and a pickup slot.
- `api/` is the Worker that takes orders, charges cards and keeps the pickup schedule.
- `notifier/` texts a customer when their order is ready.
- `docs/` holds the customer guide.
- Every folder documents itself in a `.dev/` folder next to its code. `Actors/` holds the people and systems those views name.

None of the code does anything real. It is only here so that the views have something to cite.
