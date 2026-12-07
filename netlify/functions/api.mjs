import mongoose from "mongoose";
import serverless from "serverless-http";
import { createApp } from "../../server/src/app.js";
import { connectDB } from "../../server/src/config/db.js";

const app = createApp();
const expressHandler = serverless(app);

let connectionPromise = null;

async function ensureDatabaseConnection() {
  if (mongoose.connection.readyState === 1) return;

  if (!connectionPromise) {
    connectionPromise = connectDB().catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
}

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    await ensureDatabaseConnection();
    return await expressHandler(event, context);
  } catch (error) {
    console.error("Vareon API initialization failed:", error.message);

    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Service temporarily unavailable",
      }),
    };
  }
};
