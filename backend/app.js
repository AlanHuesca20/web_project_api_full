const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const { login, createUser } = require("./controllers/users");
const auth = require("./middlewares/auth");
const usersRouter = require("./routes/users");
const cardsRouter = require("./routes/cards");

const app = express();

const { PORT = 3000 } = process.env;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/aroundb");

const errorHandler = (req, res, next) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
};

app.use(express.static(path.join(__dirname, "public")));

app.post("/signin", login);
app.post("/signup", createUser);
app.use(auth);
app.use("/", usersRouter);
app.use("/", cardsRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}...`);
});
