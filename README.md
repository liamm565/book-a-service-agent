# Book a service

You pick a service and a slot. An open slot confirms. A closed one comes back `slot_closed`.

## Six nodes

The chat does not try to do everything. Every line is sent toward one of six jobs: explore real solutions, book a service, source materials, find something to cook, learn a skill, or listen to music. A supervisor watches the thread and keeps the reply on one of those. "haircut" goes to book a service. This repo is book a service.

[Little Works](https://little-works.com) booking, cut down to that check.

`npm run demo` on Node 22+.

Porch paint books Tuesday 2pm for 90 minutes. Rail check on Monday 9am is refused.

`src/book.ts` does the check. `src/demo.ts` runs both cases.
