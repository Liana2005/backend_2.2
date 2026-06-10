const router = require("express").Router();
const pool = require("../db");


router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM aurhors");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM aurhors WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, birth_year, country } = req.body;

    const result = await pool.query(
      "INSERT INTO aurhors (name, birth_year, country) VALUES ($1, $2, $3) RETURNING *",
      [name, birth_year, country]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE author
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, birth_year, country } = req.body;

    const result = await pool.query(
      "UPDATE aurhors SET name = $1, birth_year = $2, country = $3 WHERE id = $4 RETURNING *"
      [name, birth_year, country, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM aurhors WHERE id = $1 RETURNING *",
      [id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;