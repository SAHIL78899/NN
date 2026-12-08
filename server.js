const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
  res.json({ platform: "OPSORA", status: "online" });
});

app.listen(PORT, () => {
  console.log("OPSORA chal gaya: http://localhost:3000");
});