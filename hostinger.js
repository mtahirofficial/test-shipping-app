import express from "express";
import { createRequestHandler } from "@react-router/express";
import * as build from "./build/server/index.js";

const app = express();
const port = Number(process.env.PORT || 3000);

app.disable("x-powered-by");
app.use("/assets", express.static("./build/client/assets", { immutable: true, maxAge: "1y" }));
app.use(express.static("./build/client"));
app.use(express.static("./public"));
app.all("*", createRequestHandler({ build, mode: process.env.NODE_ENV }));

app.listen(port, "0.0.0.0", () => {
  console.log(`App listening on port ${port}`);
});
