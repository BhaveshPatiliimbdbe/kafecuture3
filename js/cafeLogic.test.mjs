import test from 'node:test';
import assert from 'node:assert/strict';
import './cafeLogic.js';

const {
  filterMenuItems,
  formatINR,
  getCafeOpenStatus,
  validateReservationForm,
} = globalThis.KafeLogic;

const sampleMenu = [
  {
    id: '1',
    name: 'Flat White',
    category: 'coffee',
    categoryLabel: 'Specialty Coffee',
    priceInr: 190,
    description: 'Velvety microfoam over double espresso.',
    notes: 'Chikmagalur roast',
    dietary: 'Veg',
  },
  {
    id: '2',
    name: 'Cultured Butter Croissant',
    category: 'bakes',
    categoryLabel: 'Croissants & Bakes',
    priceInr: 180,
    description: '27-layer laminated French butter pastry.',
    notes: 'Baked every morning at 8:00 AM',
    dietary: 'Veg',
  },
  {
    id: '3',
    name: 'Sourdough Avocado Toast',
    category: 'brunch',
    categoryLabel: 'All-Day Brunch',
    priceInr: 320,
    description: 'Country sourdough with smashed avocado and feta.',
    notes: 'Jain variation available',
    dietary: 'Veg',
  },
];

test('filterMenuItems returns all items for "all" and filters specific categories', () => {
  assert.equal(filterMenuItems(sampleMenu, 'all').length, 3);
  const coffee = filterMenuItems(sampleMenu, 'coffee');
  assert.equal(coffee.length, 1);
  assert.equal(coffee[0].name, 'Flat White');
  assert.equal(filterMenuItems(sampleMenu, 'bakes').length, 1);
  assert.equal(filterMenuItems(sampleMenu, 'brunch').length, 1);
});

test('formatINR formats Indian Rupee values cleanly', () => {
  assert.equal(formatINR(190), '₹190');
  assert.equal(formatINR(1250), '₹1,250');
});

test('getCafeOpenStatus computes IST opening hours accurately', () => {
  const morningUtc = new Date('2026-12-07T04:00:00Z');
  assert.equal(getCafeOpenStatus(morningUtc).isOpen, true);
  assert.equal(getCafeOpenStatus(morningUtc).statusLabel, 'Open now');

  const lateNightUtc = new Date('2026-12-07T18:00:00Z');
  assert.equal(getCafeOpenStatus(lateNightUtc).isOpen, false);
  assert.equal(getCafeOpenStatus(lateNightUtc).statusLabel, 'Closed');
});

test('validateReservationForm catches invalid inputs and passes valid payloads', () => {
  const invalid = validateReservationForm({
    mode: 'reserve',
    name: 'A',
    contact: 'bad',
    date: '',
    timeSlot: '',
    guests: '20',
    seating: 'Window Desk',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.guests);

  const validReserve = validateReservationForm({
    mode: 'reserve',
    name: 'Aarav Patil',
    contact: '+91 98230 12345',
    date: '2026-12-10',
    timeSlot: '10:30 AM',
    guests: '2',
    seating: 'Window Desk (Power + Wi-Fi)',
    message: '',
  });
  assert.equal(validReserve.valid, true);

  const validContact = validateReservationForm({
    mode: 'contact',
    name: 'Neha Deshmukh',
    contact: 'neha@example.com',
    date: '',
    timeSlot: '',
    guests: '1',
    seating: '',
    message: 'Do you host weekend poetry or acoustic mornings?',
  });
  assert.equal(validContact.valid, true);
});
