# Crumb

A fictional pre-order app for a neighbourhood bakery, made up for the *Living Blueprints* blog series. It is small on purpose: three folders of code, a handful of external services, and enough going on to need every kind of view the [zspace-explorer](https://cyberspace-explorer.com) draws.

- `web/` is the storefront customers use to pick bread and a pickup slot.
- `api/` is the Worker that takes orders, charges cards and keeps the pickup schedule.
- `notifier/` texts a customer when their order is ready.
- `docs/` holds the customer guide.
- [`.zazzcat-com/zspace.json`](.zazzcat-com/zspace.json) is the example's zspace, in the format of the [zspace metadata standard](https://zazzcat.com/pearls/zspace-metadata-standard.md). Its documents are in `.zazzcat-com/parts/`, one file per document: the root's directly there, each folder's (`api`, `web`, `notifier`) under its name. The people and systems the views name are the records of the root's `actor` document. Paths in it are relative to this folder.

None of the code does anything real. It is only here so that the views have something to cite.
