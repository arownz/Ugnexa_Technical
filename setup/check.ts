import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import express from "express";
import request from "supertest";
import { createElement } from "react";
import ts from "typescript";
let db: MongoMemoryServer | undefined;
try {
  if (Number(process.versions.node.split(".")[0]) !== 24)
    throw new Error("Install Node.js 24, then retry.");
  if (!createElement("p", null, "Ready") || !ts.version)
    throw new Error("Software import failed.");
  const app = express();
  app.get("/health", (_req, res) => res.json({ ready: true }));
  if ((await request(app).get("/health")).status !== 200)
    throw new Error("Local server check failed.");
  db = await MongoMemoryServer.create({
    binary: { version: "7.0.24" },
    instance: {
      args: process.platform === "win32" ? [] : ["--nounixsocket"],
    },
  });
  await mongoose.connect(db.getUri(), { dbName: "computer_check" });
  await mongoose.connection.db!.command({ ping: 1 });
  console.log(
    "SETUP CHECK PASSED: Node.js, required software, local server, and temporary database are ready.",
  );
  console.log(
    "This checks your computer only. No exam questions or answers are included.",
  );
} catch (error) {
  console.error("SETUP CHECK FAILED. Send HR the command and error below.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
  await db?.stop();
}
