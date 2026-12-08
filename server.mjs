import http from "node:http";
import { createRequestHandler } from "@react-router/node";
import * as build from "./build/server/index.js";

const handleRequest = createRequestHandler(build, process.env.NODE_ENV);

const server = http.createServer(async (req, res) => {
  try {
    const protocol = "http";
    const host = req.headers.host || "localhost";
    const url = new URL(req.url || "/", `${protocol}://${host}`);

    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: ["GET", "HEAD"].includes(req.method || "GET") ? undefined : req,
      duplex: "half",
    });

    const response = await handleRequest(request);

    res.statusCode = response.status;

    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    const body = Buffer.from(await response.arrayBuffer());
    res.end(body);
  } catch (error) {
    console.error(error);
    res.statusCode = 500;
    res.end("Internal Server Error");
  }
});

const port = Number(process.env.PORT || 3000);

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
