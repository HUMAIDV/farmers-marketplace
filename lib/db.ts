// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI!;

// if (!MONGODB_URI) {
//   throw new Error("MONGODB_URI is not defined");
// }

// const cached = global.mongoose || {
//   conn: null,
//   promise: null,
// };

// declare global {
//   var mongoose: {
//     conn: typeof mongoose | null;
//     promise: Promise<typeof mongoose> | null;
//   };
// }

// global.mongoose = cached;

// async function connectDB() {
//   if (cached.conn) {
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URI);
//   }

//   cached.conn = await cached.promise;

//   return cached.conn;
// }

// export default connectDB;

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined");
}

// Create a top-level type alias before `declare global`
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
