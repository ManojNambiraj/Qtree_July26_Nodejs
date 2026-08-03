const express = require("express");
const app = express();
const connection = require("./config/db");
const userRouter = require("./router/userRouter");
const cors = require("cors");

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

connection("mongodb://localhost:27017/userapp");

app.use("/user", userRouter);

app.listen(8080, () => {
  console.log("Server running in 8080");
});
