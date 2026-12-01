# Book a service

The booking path. A person picks a service and an open time. The sample confirms that pair, or refuses a slot that is closed.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses two made-up services and two slots.

You should see `Porch paint — Tuesday 2pm (90 min)`, then `slot_closed` for the Monday slot.

## Files

- `src/book.ts` — confirm a service and a slot, or say why it cannot.
- `src/demo.ts` — runs an open slot and a closed slot.
