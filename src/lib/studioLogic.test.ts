import test from 'node:test';
import assert from 'node:assert/strict';
import { getMinBookingDate, validateBooking, submitBooking } from './booking';
import { generateWeeklySchedule } from './schedule';
import { clampPercentage, stepSliderPercentage, percentageFromPointer } from './beforeAfter';

test('getMinBookingDate formats YYYY-MM-DD in local calendar date', () => {
  const d = new Date(2026, 10, 5); // Nov 5, 2026
  assert.equal(getMinBookingDate(d), '2026-11-05');
});

test('validateBooking flags empty required fields and past dates', () => {
  const now = new Date(2026, 10, 26);
  const errors = validateBooking(
    {
      fullName: '',
      phone: '123',
      email: 'invalid-email',
      vehicleModel: '',
      service: '',
      preferredDate: '2026-11-20',
      message: ''
    },
    now
  );

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.vehicleModel);
  assert.ok(errors.service);
  assert.ok(errors.preferredDate);
});

test('submitBooking rejects filled honeypot without passing', async () => {
  const now = new Date(2026, 10, 26);
  const result = await submitBooking(
    {
      fullName: 'Aarav Mehta',
      phone: '+91 98765 43210',
      email: 'aarav@example.com',
      vehicleModel: 'Porsche 911 GT3',
      service: 'Ceramic Coating',
      preferredDate: '2026-11-28',
      message: '',
      website: 'https://spam.example'
    },
    now
  );

  assert.equal(result.ok, false);
  assert.equal(result.mode, 'rejected');
});

test('submitBooking returns explicit demo mode notice for valid submission', async () => {
  const now = new Date(2026, 10, 26);
  const result = await submitBooking(
    {
      fullName: 'Rohan Sharma',
      phone: '+91 98765 43210',
      email: 'rohan@example.com',
      vehicleModel: 'Porsche 911 Turbo S',
      service: 'Paint Protection Film',
      preferredDate: '2026-11-28',
      message: 'Full front PPF'
    },
    now
  );

  assert.equal(result.ok, true);
  assert.equal(result.mode, 'demo');
  assert.equal(result.message, 'Demo mode: this request was not sent.');
});

test('generateWeeklySchedule generates 7 consecutive days starting from input date', () => {
  const start = new Date(2026, 10, 26); // Thu Nov 26, 2026
  const rows = generateWeeklySchedule(start);
  assert.equal(rows.length, 7);
  assert.equal(rows[0].isoDate, '2026-11-26');
  assert.equal(rows[6].isoDate, '2026-12-02');
  assert.ok(rows.every(r => r.day && r.date && r.bayStatus && r.suggestedService));
});

test('beforeAfter slider helpers clamp, step, and map pointer coordinates', () => {
  assert.equal(clampPercentage(-12), 0);
  assert.equal(clampPercentage(135), 100);
  assert.equal(stepSliderPercentage(50, 'ArrowRight', false), 52);
  assert.equal(stepSliderPercentage(50, 'ArrowLeft', true), 40);
  assert.equal(stepSliderPercentage(50, 'Home'), 0);
  assert.equal(stepSliderPercentage(50, 'End'), 100);
  assert.equal(percentageFromPointer(300, 100, 400), 50);
});
