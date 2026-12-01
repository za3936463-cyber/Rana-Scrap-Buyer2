import { Router } from 'express';
import { createInquiry, healthCheck } from '../controllers/inquiryController.js';
import { validateInquiry } from '../middleware/validateInquiry.js';

const router = Router();

router.get('/health', healthCheck);
router.post('/inquiries', validateInquiry, createInquiry);

export default router;
