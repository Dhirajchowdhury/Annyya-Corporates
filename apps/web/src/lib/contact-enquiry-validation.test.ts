import test from 'node:test';
import assert from 'node:assert/strict';
import { listCatalogueProjects } from './projects/project-data';
import {
  buildContactProjectOptions,
  getContactEnquiryTypeOptions,
  validateContactEnquiryForm,
} from './contact-enquiry-validation';

test('buildContactProjectOptions combines flagship Dankuni Smart City with published ProjectRepository records', async () => {
  const projects = await listCatalogueProjects();
  const options = buildContactProjectOptions(projects);

  assert.equal(options[0]?.value, 'dankuni-smart-city');
  assert.ok(options.some((item) => item.value === 'river-links-konnagar'));
  assert.ok(options.some((item) => item.value === 'rishra-abasan'));
  assert.ok(options.some((item) => item.value === 'general-service-enquiry'));
  assert.equal(options.length, projects.length + 2);
});

test('getContactEnquiryTypeOptions exposes verified service enquiry categories', () => {
  const options = getContactEnquiryTypeOptions();
  assert.equal(options.length, 5);
  assert.ok(options.some((item) => item.value === 'property-legal-assistance'));
  assert.ok(options.some((item) => item.value === 'home-loan-assistance'));
});

test('validateContactEnquiryForm accepts valid payloads matching published projects', async () => {
  const projects = await listCatalogueProjects();
  const projectOptions = buildContactProjectOptions(projects);
  const allowedSlugs = projectOptions.map((item) => item.value);

  const result = validateContactEnquiryForm(
    {
      fullName: 'Anirban Chatterjee',
      email: 'anirban@example.com',
      phone: '+91 98300 12345',
      enquiryType: 'real-estate-development',
      interestedProject: 'river-links-konnagar',
      message: 'Please share availability and site visit timings for 3 BHK flats in River Links.',
    },
    allowedSlugs,
  );

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.parsed?.interestedProject, 'river-links-konnagar');
});

test('validateContactEnquiryForm returns explicit errors for empty fields and unknown project selection', () => {
  const result = validateContactEnquiryForm(
    {
      fullName: '',
      email: 'not-an-email',
      phone: '123',
      enquiryType: 'real-estate-development',
      interestedProject: 'fabricated-project-slug',
      message: 'Hi',
    },
    ['dankuni-smart-city', 'river-links-konnagar', 'general-service-enquiry'],
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.interestedProject);
  assert.ok(result.errors.message);
});
