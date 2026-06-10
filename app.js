const express = require("express");

const booksRouter = require("./routes/books");
const customersRouter = require("./routes/customers");
const authorsRouter = require("./routes/authors");

const app = express();
app.use(express.json());

s
app.use("/books", booksRouter);
app.use("/customers", customersRouter);
app.use("/authors", authorsRouter);


module.exports = app;