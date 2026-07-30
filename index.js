const express = require("express")
const app = express()
const connection = require("./config/db")
const userRouter = require("./router/userRouter")

app.use(express.json())

connection("mongodb://localhost:27017/userapp");

app.use("/user", userRouter)

app.listen(8080, () => {
    console.log("Server running in 8080");
})