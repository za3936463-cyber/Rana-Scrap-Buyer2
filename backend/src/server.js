import mongoose from 'mongoose';
import app from './app.js';
import config from './config/env.js';
import { connectDatabase } from './config/db.js';

let server;

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.warn(
      'Starting Express server without an active MongoDB connection. Inquiry submissions will return 503 until MongoDB is reachable.'
    );
  }

  server = app.listen(config.port, () => {
    console.log(
      `Rana Scrap Buyer Dammam API listening on port ${config.port} (${config.nodeEnv})`
    );
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
