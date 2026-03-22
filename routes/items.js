const express = require("express");
const router = new express.Router();

const items = require("../fakeDb");

/** GET /items
 * Returns all shopping items
 */
router.get("/", function (req, res) {
  return res.json(items);
});

/** POST /items
 * Adds a new item
 * Request body: { name, price }
 * Response: { added: { name, price } }
 */
router.post("/", function (req, res) {
  const newItem = {
    name: req.body.name,
    price: req.body.price,
  };

  items.push(newItem);
  return res.status(201).json({ added: newItem });
});

/** GET /items/:name
 * Returns a single item
 */
router.get("/:name", function (req, res) {
  const foundItem = items.find((item) => item.name === req.params.name);

  if (!foundItem) {
    return res.status(404).json({ error: "Item not found" });
  }

  return res.json(foundItem);
});

/** PATCH /items/:name
 * Updates an item's name and/or price
 * Response: { updated: item }
 */
router.patch("/:name", function (req, res) {
  const foundItem = items.find((item) => item.name === req.params.name);

  if (!foundItem) {
    return res.status(404).json({ error: "Item not found" });
  }

  if (req.body.name !== undefined) foundItem.name = req.body.name;
  if (req.body.price !== undefined) foundItem.price = req.body.price;

  return res.json({ updated: foundItem });
});

/** DELETE /items/:name
 * Deletes an item
 * Response: { message: "Deleted" }
 */
router.delete("/:name", function (req, res) {
  const foundIndex = items.findIndex((item) => item.name === req.params.name);

  if (foundIndex === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items.splice(foundIndex, 1);
  return res.json({ message: "Deleted" });
});

module.exports = router;