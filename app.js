// 6:3
require("dotenv").config();
require("express-async-errors");

const express = require("express");
const app = express();

const notFoundMiddlewaare = require("./middleware/not-found");
const errorHandlerMiddleware = require("./middleware/error-handler");
const routerJWT = require("./routes/main");

// middleware
app.use(express.static("./public"));
app.use(express.json());


app.use("/api/v1", routerJWT);


app.use(notFoundMiddlewaare);
app.use(errorHandlerMiddleware);


const port = process.env.PORT || 4000;

const start = async () => {
  try {
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();
