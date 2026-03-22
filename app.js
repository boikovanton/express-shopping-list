const express = require("express");
const itemsRoutes = require("./routes/items");

const app = express();

app.use(express.json());
app.use("/items", itemsRoutes);

app.get("/", function (req, res) {
  return res.json({ message: "Shopping List API" });
});

module.exports = app;