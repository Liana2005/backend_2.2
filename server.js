const app = require("./app");
const { initDB } = require("./db");

const PORT = process.env.PORT || 3001;

(async () => {
  await initDB();

  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
})();