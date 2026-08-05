const express = require("express");
const app = express();
const connection = require("./config/db");
const userRouter = require("./view/userRouter");
const cors = require("cors");
require("dotenv").config();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

connection(process.env.MONGO_URL);

app.use("/user", userRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server running in ${process.env.PORT}`);
});
