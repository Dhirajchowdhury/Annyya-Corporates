import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProjectEnquiryForm } from './project-enquiry-validation';

test('validateProjectEnquiryForm validates project enquiry against shared schema', () => {
  const result = validateProjectEnquiryForm(
    {
      fullName: 'Ritwik Chatterjee',
      phone: '+91 98300 44556',
      email: 'ritwik@example.com',
      message: 'Please share 3 BHK availability and site visit schedule.',
    },
    'River Links',
    'nijashree-awas-river-links',
  );

  assert.equal(result.valid, true);
  assert.equal(result.parsed?.interestedProject, 'nijashree-awas-river-links');
  assert.ok(result.parsed?.message.includes('[Project: River Links]'));
});

test('validateProjectEnquiryForm returns field errors when required inputs are empty or short', () => {
  const result = validateProjectEnquiryForm(
    {
      fullName: '',
      phone: '123',
      email: 'bad-email',
      message: 'short',
    },
    'Rishra Abasan',
    'residential-developments',
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});
