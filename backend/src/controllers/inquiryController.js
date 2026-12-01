import CustomerInquiry from '../models/CustomerInquiry.js';
import { isDatabaseConnected } from '../config/db.js';

export async function createInquiry(req, res, next) {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message:
          'Database service is currently unavailable. Please send your inquiry directly via WhatsApp.',
      });
    }

    const inquiry = await CustomerInquiry.create({
      ...req.sanitizedInquiry,
      submittedAt: new Date(),
      status: 'new',
    });

    return res.status(201).json({
      success: true,
      message: 'Inquiry saved successfully.',
      data: {
        id: inquiry._id,
        fullName: inquiry.fullName,
        serviceCategory: inquiry.serviceCategory,
        specificService: inquiry.specificService,
        submittedAt: inquiry.submittedAt,
        status: inquiry.status,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export function healthCheck(_req, res) {
  const dbConnected = isDatabaseConnected();
  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    service: 'Rana Scrap Buyer Dammam API',
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
}
