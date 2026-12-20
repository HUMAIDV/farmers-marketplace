import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined");
}

type MongooseInstance = typeof mongoose;

declare global {
  var mongoose: {
    conn: MongooseInstance | null;
    promise: Promise<MongooseInstance> | null;
  } | undefined;
}

const cached = global.mongoose || {
  conn: null,
  promise: null,
};

global.mongoose = cached;

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  cached.conn = await cached.promise;

  return cached.conn;
}

export default connectDB;
