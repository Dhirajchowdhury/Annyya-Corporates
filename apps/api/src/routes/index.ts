import { Router } from 'express';
import { enquiryRouter } from './enquiry.routes.js';
import { healthRouter } from './health.routes.js';

const router = Router();

router.use('/health', healthRouter);
router.use('/enquiries', enquiryRouter);

export const v1Router = router;
