import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateDankuniEnquiryForm } from './dankuni-enquiry-validation.js';

describe('validateDankuniEnquiryForm', () => {
  it('validates Dankuni enquiry form and locks interestedProject to dankuni-smart-city', () => {
    const result = validateDankuniEnquiryForm({
      fullName: 'Subhamoy Chatterjee',
      phone: '+91 98300 12345',
      email: 'subhamoy@example.com',
      plotSizePreference: '1081-1800',
      message: 'Interested in a corner residential plot and site visit schedule.',
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, {});
    assert.equal(result.apiPayload?.interestedProject, 'dankuni-smart-city');
    assert.match(result.apiPayload?.message ?? '', /1,081 – 1,800 sq\. ft\./);
  });

  it('returns clear field-level validation errors for empty or invalid inputs', () => {
    const result = validateDankuniEnquiryForm({
      fullName: '',
      phone: '12',
      email: 'invalid-email',
      plotSizePreference: '',
      message: 'hi',
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.phone);
    assert.ok(result.errors.email);
    assert.ok(result.errors.plotSizePreference);
    assert.ok(result.errors.message);
  });
});
