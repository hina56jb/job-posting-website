const mongoose = require("mongoose");

let isConnected = false;

async function connectDB(uri) {
  if (!uri) return false;
  try {
    mongoose.set("strictQuery", true);
    await Promise.race([
      mongoose.connect(uri, { serverSelectionTimeoutMS: 4000, family: 4 }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Mongo connect timeout")), 4500)),
    ]);
    isConnected = true;
    console.log("[db] MongoDB connected");
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`[db] MongoDB unavailable: ${error.message}`);
    try {
      await mongoose.disconnect();
    } catch {
      /* ignore */
    }
    return false;
  }
}

function getDbStatus() {
  return {
    connected: isConnected,
    readyState: mongoose.connection.readyState,
  };
}

module.exports = { connectDB, getDbStatus };
