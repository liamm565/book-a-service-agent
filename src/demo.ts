import { confirm } from './book.ts';

const services = [
  { id: 'paint', name: 'Porch paint', minutes: 90 },
  { id: 'check', name: 'Rail check', minutes: 30 },
];
const slots = [
  { id: 'tue-2', label: 'Tuesday 2pm', open: true },
  { id: 'mon-9', label: 'Monday 9am', open: false },
];

const booked = confirm(services, slots, 'paint', 'tue-2');
const closed = confirm(services, slots, 'check', 'mon-9');

console.log(booked.ok ? booked.summary : booked.reason);
console.log(closed.ok ? closed.summary : closed.reason);
