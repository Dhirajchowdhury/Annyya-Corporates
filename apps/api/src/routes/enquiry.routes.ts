import { Router } from 'express';
import { ContactEnquiryPayloadSchema } from '@annya/shared';

const router = Router();

/**
 * Prepared Express endpoint for upcoming Supabase PostgreSQL + Prisma enquiry persistence.
 * Validates incoming enquiry payloads against the shared Zod contract and honestly reports
 * pending database integration rather than simulating persistence.
 */
router.post('/', (req, res) => {
  const parsed = ContactEnquiryPayloadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Submitted enquiry data failed schema validation.',
      issues: parsed.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  res.status(501).json({
    status: 'pending_database_integration',
    persisted: false,
    validated: true,
    message:
      'Enquiry payload validated against @annya/shared schema; PostgreSQL persistence via Prisma will be connected in the backend database phase.',
  });
});

export const enquiryRouter = router;
