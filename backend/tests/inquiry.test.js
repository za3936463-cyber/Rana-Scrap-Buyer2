import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../src/app.js';
import { sanitizeText } from '../src/middleware/validateInquiry.js';

function request(server, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            body: JSON.parse(data),
          });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

describe('Backend API & Validation', () => {
  it('sanitizes HTML tags and extra whitespace', () => {
    assert.equal(sanitizeText('  <script>alert(1)</script>Copper   Scrap  '), 'alert(1)Copper Scrap');
  });

  it('rejects invalid inquiry payloads with 400 and field errors', async () => {
    const server = app.listen(0);
    try {
      const res = await request(server, 'POST', '/api/inquiries', {
        fullName: 'A',
        phoneNumber: '12',
        serviceCategory: 'Invalid Category',
        specificService: 'Metal Scrap',
        itemDescription: 'Hi',
        quantity: '',
        condition: '',
        pickupLocation: 'D',
      });
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.ok(res.body.errors.fullName);
      assert.ok(res.body.errors.phoneNumber);
      assert.ok(res.body.errors.serviceCategory);
    } finally {
      server.close();
    }
  });

  it('returns 503 instead of false 201 when MongoDB is not connected', async () => {
    const server = app.listen(0);
    try {
      const res = await request(server, 'POST', '/api/inquiries', {
        fullName: 'Ahmed Al-Qahtani',
        phoneNumber: '+966510464578',
        serviceCategory: 'Scrap Buying',
        specificService: 'Copper Scrap',
        itemDescription: 'Stripped copper cables from renovation',
        quantity: '200 kg',
        condition: 'Scrap',
        pickupLocation: 'Al Faisaliyah, Dammam',
        additionalMessage: 'Available for pickup tomorrow morning',
      });
      assert.equal(res.status, 503);
      assert.equal(res.body.success, false);
    } finally {
      server.close();
    }
  });
});
