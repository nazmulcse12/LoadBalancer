import express from "express";

const app = express();
const PORT = process.env.PORT || 4000;
const APP_NAME = process.env.APP_NAME || "app";

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Express!",
    app: APP_NAME,
    port: PORT,
    time: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`[${APP_NAME}] listening on port ${PORT}`);
});