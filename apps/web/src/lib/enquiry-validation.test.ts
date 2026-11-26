import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiryForm } from './enquiry-validation';

test('accepts valid enquiry payload', () => {
  const result = validateEnquiryForm({
    fullName: 'Anirban Chatterjee',
    email: 'anirban@example.com',
    phone: '+91 98300 12345',
    interestedProject: 'dankuni-smart-city',
    message: 'Interested in residential plot options near NH-2 in Dankuni Smart City.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.parsed?.interestedProject, 'dankuni-smart-city');
});

test('returns clear field-level errors for missing or malformed fields', () => {
  const result = validateEnquiryForm({
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    interestedProject: '',
    message: 'Short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.interestedProject);
  assert.ok(result.errors.message);
});
